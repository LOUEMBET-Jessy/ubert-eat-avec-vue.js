<template>
    
    
    <div class="container">
        <div class="header">
            <RouterLink to="/">
                <div class="retour">
                    <img src="https://d3i4yxtzktqr9n.cloudfront.net/web-eats-v2/ee037401cb5d31b23cf780808ee4ec1f.svg" alt="" srcset="">
                    
                </div>
            </RouterLink>
        </div>

        <div class="image">
            <h2 ref="moussavou">{{ restaurant.name }}</h2><br><br>
            <img :src="restaurant.image" alt="" srcset=""><br><br>
            
            <div class="infos">
                <div class="top">
                    
                    <p class="time">
                        <span>Temps de Livraison : {{ restaurant.drive_time }}</span>
                    </p>
                    
                    <span class="service">Note de service 
                        <p class="note">{{ restaurant.note }}</p>
                    </span>
                    
                </div>
            </div>
            
        </div>

        <div class="conteneur">
            <h1>------------ Nos Offres Les Plus Populaires -------------</h1>

            <div class="contenue1">
                <div class="image1">
                    <img src="https://api.pizzahut.io/v1/content/fr-fr/fr-1/images/promo/hutdeals-menu.e24b1f179135016f51624a093c1be7cb.1.jpg" alt="">
                <p>Offre non cumulable, disponible jusqu'au 01.04.2024 Les prix varient </p>
                </div>

                <div class="image1">
                    <img src="https://api.pizzahut.io/v1/content/fr-fr/fr-1/images/promo/menu-melts.c1b8577f1cf0d30eca908a65d2b4b3e0.1.jpg" alt="">
                <p>Offre non cumulable, disponible jusqu'au 01.04.2024 Les prix varient </p>
                </div>

            </div>

            <a href="#">Voir toutes les Offres et menus</a>
        </div><br><br>


        <footer>
        <div>
            <ul>
                <li><a href="#">A propos</a></li>
                <li><a href="#">Services</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Carrières</a></li>
                <li><a href="#">Presse</a></li>
            </ul>
        </div>
        <div>
            <p>&copy; 2024 Uber Technologies Inc. Tous droits réservés.</p>
        </div>
    </footer>
    </div>
</template>

<script>


import BDD from '../BDD'
import { useRoute } from 'vue-router'

export default {
name: 'RESTAURANT',
      mounted(){
        // const nom2 = this.$refs.moussavou.textContent;
        // this.readText("Bienvenue chez " + nom2 + ", nous vous proposons un service de qualité en un temps record. Commandez dès maintenant" );
      },
      methods:{
        readText(text){
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'fr-FR';
            speechSynthesis.speak(utterance);
        }
      },
setup(){
    const route = useRoute()
    const restaurant = BDD.find((restaurant)=> restaurant.name === route.params.name)
    return{
        restaurant
    }
}
}
</script>

<style lang="scss" scoped>
.container{
    width: 100%;
    margin: 0;
    padding: 0;

    
footer {
            background-color: #333;
            color: #fff;
            padding: 20px 0;
            text-align: center;
            margin-top: 200px;
        }

        footer ul {
            list-style: none;
            padding: 0;
        }

        footer ul li {
            display: inline-block;
            margin-right: 20px;
        }

        footer ul li:last-child {
            margin-right: 0;
        }

        footer a {
            color: #fff;
            text-decoration: none;
        }

    .conteneur{
        display: block;
        width: 100%;
        height: 500px;
        text-align: center;
        .contenue1{
            display: flex;
            justify-content: space-between;
            width: 100%;
            img{
                width: 95%;
                margin: 10px;
            }        
            
        }
        a{
            text-decoration: none !important;
            color: #fff;
            background-color: rgba(47, 177, 69, 0.979);
            border: none;
            height: 50px;
            width: 870px;cursor: pointer;
            outline: none;
            padding-left: 100px;
            padding-right: 200px;
            justify-content: center;
            font-size: 2rem;
            border-radius: 15px;
            display: block;
            margin-left: 120px;
            margin-top: 50PX;
        }
        
    }
}
.image{
    width: 100%;
    text-align: center;
    img{
        width: 75%;
        height: 400px;
    }
    .infos{
        width: 75%;
        
        .top{
            margin: 10px 0px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            .note{
                background-color: #eeeeee;
                margin-left: 50px;
                height: 30px;
                width: 30px;
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 0.8rem;
                border-radius: 50%;
            }
            .time{
                display: flex;
                justify-content: center;
                align-items: center;
                margin-left: 250px;
            }
        }
    }

    
}
.retour{
    justify-content: center;
    text-align: center;
    width: 100px;
    border-radius: 10px;
    height: 30px;
    margin: 25px 25px;
    font-size: large;
    font-weight: 400;
    cursor: pointer;
    pointer-events: none;
    text-decoration: none !important;
    color: #fff;
    &:hover{
        font-weight: 900;
    }
}



</style>