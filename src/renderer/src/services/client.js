import { reactive } from "vue";
import ConnectionHandler from "./connectionHandler";

export const client = reactive(new ConnectionHandler());