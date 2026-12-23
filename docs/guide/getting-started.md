---
title: Getting Started
layout: page
sidebar: false
aside: false
prev: false
next: false
head:
  - - meta
    - http-equiv: refresh
      content: 0; url=/docs/
---

<script setup>
import { onMounted } from 'vue'
import { useRouter, withBase } from 'vitepress'

const router = useRouter()
onMounted(() => {
  router.go(withBase('/'))
})
</script>

Redirecting to [Getting Started](/)…
