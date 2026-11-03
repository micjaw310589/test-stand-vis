import { reactive } from "vue";
import WSClient from "./wsClient";

export const client = reactive(new WSClient());