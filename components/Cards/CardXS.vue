<script setup lang="ts">
const props = defineProps<{
  data: {
    name: string;
    slug: string;
    feature: {
      name: string;
      url: string;
    };
    price: {
      price: number;
    };
  };
}>();
</script>

<template>
  <nuxt-link class="flex gap-3 justify-start" :to="`/${props.data.slug}`">
    <div>
      <figure class="aspect-square w-20 h-20">
        <nuxt-img
          :alt="props.data.feature.name"
          class="object-cover w-full h-full rounded-md"
          :src="cloudinaryImageUrl(props.data.feature.url)"
        />
      </figure>
    </div>
    <div class="">
      <div>
        <span
          class="inline-block text-xs font-medium tracking-wider uppercase text-[#1b4d42]"
        >
          Apartment
        </span>
        <h2 class="text-lg">
          {{ props.data.name }}
        </h2>
        <span class=" text-base">
          {{ currencyFormat(props.data.price?.price) }} /Nacht
        </span>
      </div>
    </div>
  </nuxt-link>
</template>

<style scoped></style>
