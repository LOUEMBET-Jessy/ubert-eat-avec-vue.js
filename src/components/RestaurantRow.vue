<template>
  <div class="Restaurant--Row">
    
    <div class="wrapper--card">
        <RouterLink class="restaurant--wrapper" v-for="(card, index) in three_restaurant" :key="index" :to="{name: 'Restaurant', params: { name: card.name}}">
            <RestaurantCard :info_restaurant="card"/>
        </RouterLink>
        
    </div>
  </div>
</template>

<script>

import RestaurantCard from "./RestaurantCard.vue";
export default {
    name: 'RestaurantRow',
    components:{
        RestaurantCard,
    },
    props: {
        three_restaurant: Array
    }
}
</script>


    <style lang="scss">
    .Restaurant--Row{
        margin-bottom: 50px;
    
        .restaurant--wrapper{
            width: 32%;
            text-decoration: none !important;
            color: #000;
        }
        .wrapper--card{
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        
    }
    
    </style>