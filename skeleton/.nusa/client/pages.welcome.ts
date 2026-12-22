import { hydrate } from "svelte";
import Page from "../../resources/views/pages/welcome.svelte";

const target = document.getElementById("app")!;
const props = JSON.parse(document.getElementById("__larabun_props__")?.textContent ?? "{}");
hydrate(Page, { target, props });
