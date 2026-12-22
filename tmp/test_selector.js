const { JSDOM } = require("jsdom");
const dom = new JSDOM("<!DOCTYPE html><html><body><div id=\"root\"></div></body></html>", { url: "https://localhost:3000" });
global.window = dom.window;
global.document = dom.window.document;
global.navigator = dom.window.navigator;
global.localStorage = {
  getItem: (k) => {
    if (k === "currentPage") return "dashboard";
    return null;
  },
  setItem: () => {},
  removeItem: () => {},
  clear: () => {}
};

async function testPage(pageId) {
  global.localStorage.getItem = (k) => {
    if (k === "currentPage") return pageId;
    return null;
  };
  const React = require("react");
  const ReactDOMServer = require("react-dom/server");
  const App = require("./src/App").default;

  const html = ReactDOMServer.renderToString(React.createElement(App));
  dom.window.document.getElementById("root").innerHTML = html;

  const sel1 = "div#root:nth-of-type(1) > div:nth-of-type(1) > main:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > button:nth-of-type(1)";
  const sel2 = "div#root:nth-of-type(1) > div:nth-of-type(1) > main:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > button:nth-of-type(2)";
  const sel3 = "div#root:nth-of-type(1) > div:nth-of-type(1) > main:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > button:nth-of-type(3)";

  const b1 = dom.window.document.querySelector(sel1);
  const b2 = dom.window.document.querySelector(sel2);
  const b3 = dom.window.document.querySelector(sel3);
  if (b1 || b2 || b3) {
    console.log(`FOUND ON PAGE [${pageId}]:`);
    console.log("Button 1:", b1 ? b1.outerHTML : "NONE");
    console.log("Button 2:", b2 ? b2.outerHTML : "NONE");
    console.log("Button 3:", b3 ? b3.outerHTML : "NONE");
    return true;
  }
  return false;
}

async function run() {
  const pages = [
    "dashboard", "vault", "library", "document-analysis", "history", 
    "shared-threads", "workflows", "billing", "guidance", "knowledge", 
    "help", "research", "cases", "compliance", "generator", 
    "create", "tips", "options"
  ];
  for (const p of pages) {
    try {
      if (await testPage(p)) break;
    } catch (e) {
      // ignore
    }
  }
  console.log("Done testing pages.");
}
run();
