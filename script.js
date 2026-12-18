let escURL;
let fileURL;

function print(string, safe = false) {
  if (safe) output.innerHTML += string;
  else output.innerText += string;
  return true;
}

function HTMLsanatize(string) {
  return string.replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

if (localStorage.getItem("escURL") != null) {
  escURL = localStorage.getItem("escURL");
} else {
  escURL = "https://clever.com";
  localStorage.setItem("escURL", escURL);
}

if (localStorage.getItem("pageTitle") != null) {
  document.title = localStorage.getItem("pageTitle");
} else {
  document.title = "CLI";
}

function parseFlags(args) {
  let flags = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i][0] === '-') {
      flags.push(args[i]);
    }
  }
  return flags;
}

const commands = {
  // Util
  help: (args) => {
    return `<pre>
Available Commands: 
help: shows the help screen 
bgcolor [color]: changes the background color [default: deep charcoal] 
color [color]: changes the font color [default: lime] 
title [title]: changes the web page name [default: CLI] 
clear: clears the console
escape [flag?] [url]: changes the webpage to the url [default: clever]
> The -d flag changes the default URL instead of redirecting 
> Note: after redirecting, the favicon will change to the site you redirected to.
esc: shorthand for escape, changes the webpage to the default URL
add [addend] [addend]: adds two numbers
freq [URL]: sends a fetch request to the URL
execute [Code]: returns the answer (execute 1 + 1: output 2)
load: loads a file [popup]
launch [file name]: launches another program (learn more at: launch help)
terminate: terminates the launch
disguise [url?]: opens loader and redirects current tab
    </pre>`;
  },
  bgcolor: (args) => {
    document.body.style.backgroundColor = args[0] || "#111";
    document.getElementById('console-window').style.backgroundColor = args[0] || "#111";
    return `Changed page background to ${args[0] || "deep charcoal."}`;
  },
  color: (args) => {
    document.getElementById("console-window").style.color = args[0] || "#0f0";
    input.style.color = args[0] || "#0f0";
    return `Changed text color to ${args[0] || "lime."}`;
  },
  title: (args) => {
    const newTitle = args.join(" ") || "CLI";
    document.title = newTitle;
    localStorage.setItem("pageTitle", newTitle);
    return `Updated page title to "${newTitle}"`;
  },
  clear: (args) => {
    output.innerHTML = "";
    return null;
  },
  escape: (args) => {
    if (args[0] === '-d') {
      try {
        escURL = new URL(args[1]);
      } catch (error) {
        escURL = "https://clever.com";
        return `An error has occurred (format your url correctly); new default URL: ${escURL}`;
      }
      localStorage.setItem("escURL", escURL.toString());
      return `The default escape URL has been changed to ${escURL}`;
    } else {
      window.location.replace(args[0] || escURL);
    }
  },
  esc: (args) => {
    window.location.replace(escURL);
  },

  // Functional
  debug: (args) => {
    return parseFlags(args);
  },
  add(args) {
    return Number(args[0]) + Number(args[1]);
  },
  async freq(args) {
    const targetUrl = args[0];
    if (!targetUrl || !URL.canParse(targetUrl)) {
      return "Failed to parse URL. Breaking.";
    }
    print("Fetching...\n");
    try {
      const response = await fetch(targetUrl);
      if (!response.ok) {
        return "Invalid URL or client-side issue. Could also be a network or locally blocked site.";
      }
      return await response.text();
    } catch (error) {
      return `Fetch error: ${error.message}`;
    }
  },
  execute(args) {
    const string = args.join(" ") || "hello";
    try {
      const ans = eval(string);
      if (ans === undefined || ans === null || ans === "") {
        return "Not a valid statement";
      }
      return ans;
    } catch (err) {
      return `Error: ${err.message}`;
    }
  },
  async load(args) {
    const fileUpload = document.getElementById("fileInput");

    const result = await new Promise(resolve => {
      fileUpload.onchange = () => resolve(fileUpload.files[0] ?? null);
      fileUpload.oncancel = () => resolve(null);
      fileUpload.click();
    });
    if (result != null) {
      fileURL = URL.createObjectURL(result);
      return "Loaded: " + result.name;
    }
    return "Failed to load";
  },
  terminate() {
    document.querySelector("iframe").style.display = "none";
    document.getElementById("backKey").style.display = "none";
  },
  launch(args) {
    const target = args[0];
    if (!target) return "Usage: launch [program | url] (type 'launch help' for options)";

    if (target === "help") {
      this.terminate();
      return `<pre>gba: emulator that supports GBA (use 'load' first to pick a ROM)
gm-toolkit: a toolkit for utility in games
mental: mental math trainer
cas: computer algebra system
[url]: goes to that url (not unblocked)</pre>`;
    }

    const iFrame = document.getElementById("screenFrame");
    document.getElementById("backKey").style.display = "flex";
    iFrame.style.width = "100%";
    iFrame.style.height = "100vh";
    iFrame.style.display = "block";

    if (URL.canParse(target)) {
      iFrame.src = target;
    } else if (target === "gm-toolkit") {
      iFrame.src = "./CLI/gm-toolkit.html";
    } else if (target === "gba") {
      iFrame.addEventListener("load", () => {
        const file = document.getElementById("fileInput").files[0];
        if (file) {
          iFrame.contentWindow.postMessage({
            type: "LOAD_ROM",
            file: file
          }, "*");
        }
      }, { once: true });

      iFrame.src = "./gba.html";
      iFrame.requestFullscreen?.();
      return `Powered By EmulatorJS`;
    } else if (target === "mental") {
      iFrame.src = "./CLI/mental.html";
    } else if (target === "ragdoll" || target === "archers") {
      iFrame.src = "https://crazygames.com";
    } else if (target === "cas") {
      iFrame.src = "./cas.html";
    } else {
      this.terminate();
      return `Unknown program: ${target}. Type 'launch help' for options.`;
    }

    iFrame.requestFullscreen?.();
    return null;
  },
  disguise(args) {
    window.open("./loader.html");
    window.location.replace(args[0] || escURL);
  }
};

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js");
}
