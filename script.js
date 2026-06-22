// =======================
// NOTES
// =======================

function saveNote() {
    const note = document.getElementById("note").value;

    localStorage.setItem("note", note);

    const lang = localStorage.getItem("language") || "en";

    alert(
        lang === "fr"
        ? "Note sauvegardée !"
        : "Note saved!"
    );
}

function loadNote() {
    document.getElementById("note").value =
        localStorage.getItem("note") || "";
}

// =======================
// TO-DO LIST
// =======================

let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {

    const list =
    document.getElementById("taskList");

    list.innerHTML = "";

    tasks.forEach((task, index) => {

        const li =
        document.createElement("li");

        li.innerHTML = `
            ${task}
            <button onclick="deleteTask(${index})">
                ❌
            </button>
        `;

        list.appendChild(li);
    });
}

function addTask() {

    const input =
    document.getElementById("taskInput");

    if (input.value.trim() === "") return;

    tasks.push(input.value);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    input.value = "";

    renderTasks();
}

function deleteTask(index) {

    tasks.splice(index, 1);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    renderTasks();
}

// =======================
// GPA CALCULATOR
// =======================

function calculateAverage() {

    const n1 =
    parseFloat(document.getElementById("n1").value) || 0;

    const n2 =
    parseFloat(document.getElementById("n2").value) || 0;

    const n3 =
    parseFloat(document.getElementById("n3").value) || 0;

    const avg =
    ((n1 + n2 + n3) / 3).toFixed(2);

    const lang =
    localStorage.getItem("language") || "en";

    document.getElementById("result").innerText =
        lang === "fr"
        ? `Moyenne : ${avg}`
        : `Average : ${avg}`;
}

// =======================
// ONLINE / OFFLINE
// =======================

window.addEventListener("offline", () => {

    const lang =
    localStorage.getItem("language") || "en";

    document.getElementById("status").innerHTML =
        lang === "fr"
        ? "📴 Hors ligne"
        : "📴 Offline";
});

window.addEventListener("online", () => {

    const lang =
    localStorage.getItem("language") || "en";

    document.getElementById("status").innerHTML =
        lang === "fr"
        ? "🟢 En ligne"
        : "🟢 Online";
});

// =======================
// SERVICE WORKER
// =======================

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js");
}

// =======================
// TRANSLATIONS
// =======================

const translations = {

    en: {

        heroTitle:
        "Smart Learning Without Internet",

        heroText:
        "StudyHub Offline helps students organize notes, manage tasks and calculate academic performance anytime, anywhere — even without Wi-Fi or mobile data.",

        assistantTitle:
        "Your Personal Study Assistant",

        assistantText:
        "A fully offline study application designed for students to manage notes, tasks and academic performance anywhere.",

        notes:
        "📝 Notes",

        todo:
        "✅ To-Do List",

        gpa:
        "📊 GPA Calculator",

        save:
        "Save",

        add:
        "Add",

        calculate:
        "Calculate",

        notePlaceholder:
        "Write your notes here...",

        taskPlaceholder:
        "New task",

        online:
        "🟢 Online",

        offline:
        "📴 Offline"
    },

    fr: {

        heroTitle:
        "Apprendre Sans Internet",

        heroText:
        "StudyHub Offline permet aux étudiants d'organiser leurs notes, gérer leurs tâches et calculer leurs résultats académiques partout, même sans connexion Internet.",

        assistantTitle:
        "Votre Assistant d'Études Personnel",

        assistantText:
        "Une application d'étude entièrement hors ligne conçue pour gérer les notes, les tâches et les performances académiques.",

        notes:
        "📝 Notes",

        todo:
        "✅ Liste des tâches",

        gpa:
        "📊 Calculateur de moyenne",

        save:
        "Sauvegarder",

        add:
        "Ajouter",

        calculate:
        "Calculer",

        notePlaceholder:
        "Écris tes notes ici...",

        taskPlaceholder:
        "Nouvelle tâche",

        online:
        "🟢 En ligne",

        offline:
        "📴 Hors ligne"
    }
};

// =======================
// LANGUAGE SWITCH
// =======================

function setLanguage(lang) {

    localStorage.setItem("language", lang);

    document.getElementById("hero-title").textContent =
    translations[lang].heroTitle;

    document.getElementById("hero-text").textContent =
    translations[lang].heroText;

    document.getElementById("assistant-title").textContent =
    translations[lang].assistantTitle;

    document.getElementById("assistant-text").textContent =
    translations[lang].assistantText;

    document.getElementById("notes-title").textContent =
    translations[lang].notes;

    document.getElementById("todo-title").textContent =
    translations[lang].todo;

    document.getElementById("gpa-title").textContent =
    translations[lang].gpa;

    document.getElementById("save-btn").textContent =
    translations[lang].save;

    document.getElementById("add-task-btn").textContent =
    translations[lang].add;

    document.getElementById("calculate-btn").textContent =
    translations[lang].calculate;

    document.getElementById("note").placeholder =
    translations[lang].notePlaceholder;

    document.getElementById("taskInput").placeholder =
    translations[lang].taskPlaceholder;

    document.getElementById("status").innerHTML =
    navigator.onLine
        ? translations[lang].online
        : translations[lang].offline;
}

// =======================
// LOAD APP
// =======================

window.onload = () => {

    loadNote();

    renderTasks();

    const savedLang =
    localStorage.getItem("language") || "en";

    setLanguage(savedLang);
};