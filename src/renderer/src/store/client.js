import { reactive } from "vue";
import WSClient from "../services/wsClient";

export const client = reactive(new WSClient());