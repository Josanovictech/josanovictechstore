// ===============================
// JosanovicTech Support
// Firebase Authentication + WhatsApp
// ===============================

// ---------- FIREBASE CONFIG ----------
const firebaseConfig = {
  apiKey: "AIzaSyBU7IL6Wm2F89ZK5qbmGIMtutQhBA4VtUo",
  authDomain: "josanovictechauth.firebaseapp.com",
  projectId: "josanovictechauth",
  storageBucket: "josanovictechauth.firebasestorage.app",
  messagingSenderId: "407987063355",
  appId: "1:407987063355:web:115181e31708f4ac766a1e",
  measurementId: "G-GL2MK479MS"
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();

// ---------------------------
// ELEMENTS
// ---------------------------

const loginBtn = document.getElementById("loginBtn");
const email = document.getElementById("email");
const password = document.getElementById("password");

const loginBox = document.getElementById("loginBox");
const dashboard = document.getElementById("dashboard");
const welcomeText = document.getElementById("welcomeText");

// ---------------------------
// CONNEXION
// ---------------------------

if (loginBtn) {

loginBtn.onclick = function(){

    auth.signInWithEmailAndPassword(
        email.value,
        password.value
    )

    .then(()=>{

        alert("Connexion réussie.");

    })

    .catch((error)=>{

        alert(error.message);

    });

};

}

// ---------------------------
// VERIFICATION
// ---------------------------

auth.onAuthStateChanged(function(user){

    if(user){

        loginBox.style.display="none";

        dashboard.style.display="block";

        let nom="Client";

        if(user.displayName){

            nom=user.displayName;

        }else{

            nom=user.email.split("@")[0];

        }

        welcomeText.innerHTML=
        "👋 Bienvenue <b>"+nom+
        "</b><br><br>Bienvenue chez <b>JosanovicTech</b>.<br>De quoi pouvons-nous vous être utile aujourd'hui ?";

    }

    else{

        dashboard.style.display="none";

        loginBox.style.display="block";

    }

});

// ---------------------------
// WHATSAPP
// ---------------------------

const numero="243847803318";

function envoyer(service){

let message=

`Bonjour JosanovicTech 👋

Je suis connecté à mon espace client.

Je souhaite bénéficier du service suivant :

${service}

Merci.`;

window.open(
"https://wa.me/"+numero+
"?text="+encodeURIComponent(message),
"_blank"
);

}

// ---------------------------
// SERVICES
// ---------------------------

document.querySelectorAll(".service-card").forEach(function(card){

card.addEventListener("click",function(){

const service=this.getAttribute("data-service");

envoyer(service);

});

});

// ---------------------------
// DECONNEXION
// ---------------------------

const logout=document.getElementById("logoutBtn");

if(logout){

logout.onclick=function(){

auth.signOut();

};

}

// ---------------------------
// MESSAGE DE BIENVENUE
// ---------------------------

console.log("JosanovicTech Support Ready !");
