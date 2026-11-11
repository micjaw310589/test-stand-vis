import { reactive } from "vue";
import WSClient from "../models/wsClient";
import { parseData } from "../store/chartDataStore";

export const client = reactive(
  new WSClient(parseData)
);

