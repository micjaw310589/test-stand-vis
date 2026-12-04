import { ref } from "vue";

export const msg = ref('');
export const isSuccess = ref(false);

export function messageHandler(_msg, _isSuccess = false) {
  msg.value = _msg;
  isSuccess.value = _isSuccess;
}