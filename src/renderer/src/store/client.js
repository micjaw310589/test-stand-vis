import { reactive } from "vue";
import WSClient from "../models/wsClient";

export const client = reactive(new WSClient());