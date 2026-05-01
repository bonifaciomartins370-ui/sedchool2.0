script.js
// SUPABASE
const SUPABASE_URL = "https://dbwuwswngmskzzruomka.supabase.co";
const SUPABASE_KEY = "sb_publishable_bpWowaRibvVAxQR85MfLng_3wEDjoa-";

const client = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// LOGIN / REGISTRO
let modoLogin = true;

function toggleForm() {
  const btn = document.querySelector(".login-box button");
  const toggle = document.getElementById("toggle");

  modoLogin = !modoLogin;

  if (modoLogin) {
    btn.innerText = "Entrar";
    toggle.innerText = "Não tens conta? Registar";
  } else {
    btn.innerText = "Criar conta";
    toggle.innerText = "Já tens conta? Entrar";
  }
}

// BOTÃO PRINCIPAL
function handleAuth() {
  if (modoLogin) {
    login();
  } else {
    registrar();
  }
}

// LOGIN
async function login() {
  const email = document.querySelector('input[type="email"]').value;
  const password = document.querySelector('input[type="password"]').value;

  const { data, error } = await client.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    alert("Erro: " + error.message);
  } else {
    alert("Login feito!");
    document.getElementById("login-screen").style.display = "none";
  }
}

// REGISTRO
async function registrar() {
  const email = document.querySelector('input[type="email"]').value;
  const password = document.querySelector('input[type="password"]').value;

  const { data, error } = await client.auth.signUp({
    email,
    password
  });

  if (error) {
    alert("Erro: " + error.message);
  } else {
    alert("Conta criada! Agora faz login.");
  }
}

// MENU
function show(id) {
  let pages = document.querySelectorAll(".page");
  let buttons = document.querySelectorAll(".menu button");

  pages.forEach(p => p.classList.remove("active"));
  buttons.forEach(b => b.classList.remove("active"));

  document.getElementById(id).classList.add("active");
  event.target.classList.add("active");
}

// DARK MODE
function toggleDark() {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
}

window.onload = () => {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }
};


  

  
    