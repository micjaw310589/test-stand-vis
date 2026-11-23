<script>
  
</script>

<template>
  <button class="btn">
    <slot/>
  </button>
</template>

<style>
.btn {
  flex: 1;
  padding: 10px;
  border: none;
  border-radius: 2px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s, opacity 0.2s;
  color: #ffffff;
  background-color: #3f3f46;
}

.btn:hover:not(:disabled) {
  background-color: #52525b;
}

.btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>