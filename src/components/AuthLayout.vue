<template>
  <div class="auth-page">
    <div class="overlay"></div>
    <div class="slot-wrap">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.auth-page{
  min-height:100vh;
  background: url("@/assets/bg-auth.jpg") center/cover no-repeat;
  position:relative;
  display:flex;
  align-items:center;
  justify-content:center;
  padding:24px;
}
.overlay{
  position:absolute;
  inset:0;
  background: rgba(0,0,0,0.62);
}
.slot-wrap{
  position:relative;
  z-index:2;
  width:min(420px, 100%);
}
</style>
