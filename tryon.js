import { FaceLandmarker, FilesetResolver } from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/+esm";

const $ = (s) => document.querySelector(s);
const params = new URLSearchParams(location.search);
const productId = params.get("product");
const statusEl = $("#status");
const video = $("#camera");
const photo = $("#photo");
const canvas = $("#overlay");
const ctx = canvas.getContext("2d");
let product = null, stream = null, landmarker = null, landmarkerMode = null, photoUrl = null, running = false, frameId = 0;

const say = (message) => { statusEl.textContent = message; };
const money = (n) => new Intl.NumberFormat(AYIGIRI_CONFIG.currencyLocale, {style:"currency",currency:AYIGIRI_CONFIG.currency}).format(n);
const safe = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

async function loadLandmarker(mode) {
  if (landmarker && landmarkerMode === mode) return landmarker;
  if (landmarker) { await landmarker.close(); landmarker = null; }
  say("Loading face tracking…");
  const vision = await FilesetResolver.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm");
  landmarker = await FaceLandmarker.createFromOptions(vision, {
    baseOptions: { modelAssetPath: "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task", delegate: "CPU" },
    runningMode: mode, numFaces: 1
  });
  landmarkerMode = mode;
  return landmarker;
}

function getOverlayImage() {
  const src = product.tryOnImage || "";
  if (!src) return null;
  const img = new Image();
  img.src = src;
  return img;
}
let jewelryImage = null;

function drawJewelry(landmarks) {
  if (!jewelryImage || !jewelryImage.complete || !jewelryImage.naturalWidth) return;
  const left = landmarks[127], right = landmarks[356];
  const faceWidth = Math.hypot((right.x-left.x)*canvas.width,(right.y-left.y)*canvas.height);
  const w = Math.max(18, faceWidth * 0.13);
  const h = w * (jewelryImage.naturalHeight / jewelryImage.naturalWidth);
  const points = [left,right];
  for (const p of points) {
    const x = p.x * canvas.width - w/2;
    const y = p.y * canvas.height + faceWidth*0.035;
    ctx.drawImage(jewelryImage, x, y, w, h);
  }
}

function drawPhotoPreview() {
  if (!photo.src || !photo.naturalWidth) return;
  canvas.width = photo.naturalWidth; canvas.height = photo.naturalHeight;
  ctx.clearRect(0,0,canvas.width,canvas.height); ctx.drawImage(photo,0,0);
}

async function runPhoto(file) {
  stopCamera(false);
  if (!file || !file.type.startsWith("image/")) return;
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = URL.createObjectURL(file);
  photo.src = photoUrl; photo.hidden = false; video.hidden = true;
  await new Promise((resolve,reject)=>{photo.onload=resolve;photo.onerror=reject;});
  canvas.width = photo.naturalWidth; canvas.height = photo.naturalHeight;
  ctx.drawImage(photo,0,0);
  $("#stage-placeholder").hidden = true;
  try {
    if (jewelryImage && !jewelryImage.complete) await new Promise((resolve,reject)=>{jewelryImage.onload=resolve;jewelryImage.onerror=reject;});
    const detector = await loadLandmarker("IMAGE");
    const result = detector.detect(photo);
    if (result.faceLandmarks?.length) {
      ctx.drawImage(photo,0,0);
      drawJewelry(result.faceLandmarks[0]);
      say("Preview ready. Your photo stays on this device.");
    } else say("We couldn't detect a face. Try a front-facing photo with both ears visible.");
  } catch (e) { say("Face tracking couldn't load. Check your connection and try again."); }
}

function stopCamera(update=true) {
  running = false; cancelAnimationFrame(frameId);
  if (stream) stream.getTracks().forEach(t=>t.stop());
  stream = null; video.srcObject = null; video.hidden = true;
  $("#stop-camera").disabled = true;
  if (update) say("Camera stopped. You can upload a photo or start the camera again.");
}

async function cameraFrame() {
  if (!running || !landmarker) return;
  if (video.readyState >= 2) {
    const w=video.videoWidth,h=video.videoHeight;
    if (canvas.width!==w || canvas.height!==h) {canvas.width=w;canvas.height=h;}
    ctx.drawImage(video,0,0,w,h);
    const result=landmarker.detectForVideo(video,performance.now());
    if (result.faceLandmarks?.length) {drawJewelry(result.faceLandmarks[0]);say("Live preview active.")}
    else say("Move into view and face the camera.");
  }
  frameId=requestAnimationFrame(cameraFrame);
}

async function startCamera() {
  try {
    stopCamera(false);
    photo.hidden=true; video.hidden=false;
    $("#stage-placeholder").hidden=true;
    if (!navigator.mediaDevices?.getUserMedia) throw new Error("Secure camera access is unavailable");
    await loadLandmarker("VIDEO");
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user"},audio:false});
    video.srcObject=stream; await video.play();
    running=true; $("#stop-camera").disabled=false;
    say("Camera is on. Position your face so both ears are visible.");
    cameraFrame();
  } catch (e) {
    stopCamera(false);
    say(e.name==="NotAllowedError" ? "Camera permission was not granted. You can upload a photo instead." : "Camera unavailable. Use photo upload or try a supported browser over HTTPS.");
  }
}

async function init() {
  $("#year").textContent=new Date().getFullYear();
  try {
    const response=await fetch("catalog/products.json");
    const data=await response.json();
    product=(data.products||[]).find(p=>p.id===productId && p.active!==false && p.category==="Earrings");
    if (!product) {
      say("This earring is not available for virtual try-on yet.");
      $("#product-name").textContent="Earring not found";
      $("#start-camera").disabled=true; $("#photo-input").disabled=true;
      return;
    }
    $("#product-name").textContent=product.name;
    $("#product-description").textContent=product.description||"A thoughtful AYIGIRI find.";
    $("#product-price").textContent=money(Number(product.price)||0);
    $("#product-image").innerHTML=product.image?'<img src="'+safe(product.image)+'" alt="'+safe(product.name)+'">':"✧";
    $("#add-to-bag").href="index.html#shop";
    jewelryImage=getOverlayImage();
    if (!product.tryOnImage) say("This item is selected. A transparent try-on image has not been added yet, so the preview overlay will appear once AYIGIRI adds that product asset.");
    else say("Selected: "+product.name+". Choose camera or upload a photo.");
    $("#change-item").onclick=()=>location.href="index.html#shop";
    $("#add-to-bag").onclick=(e)=>{e.preventDefault();sessionStorage.setItem("ayigiri-pending-add",product.id);location.href="index.html#shop";};
    $("#start-camera").onclick=startCamera;
    $("#stop-camera").onclick=()=>stopCamera();
    $("#photo-input").onchange=e=>runPhoto(e.target.files?.[0]);
    window.addEventListener("pagehide",()=>{stopCamera(false);if(photoUrl)URL.revokeObjectURL(photoUrl);if(landmarker)landmarker.close();});
  } catch(e) { say("We couldn't load the collection. Please return to the shop and try again."); }
}
init();