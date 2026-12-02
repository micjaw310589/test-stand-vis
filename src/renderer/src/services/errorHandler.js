import { ref } from "vue";

export const errorMsg = ref('');

export function handleError(msg) {
  errorMsg.value = msg;
}