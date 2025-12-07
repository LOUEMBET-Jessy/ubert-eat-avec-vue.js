<template>
    <div class="home">
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css">

      <div class="container">
        <div class="header">
          
            <div class="log">

                <div class="menu-toggle">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
              <!-- Logo -->
              <img src="https://d3i4yxtzktqr9n.cloudfront.net/web-eats-v2/97c43f8974e6c876.svg" alt="Logo" srcset="">
              <!-- Boutons de connexion et d'inscription -->
            </div>
          <div class="bouton">
             
                
            <a href="https://auth.uber.com/v2/?breeze_local_zone=dca18&next_url=https%3A%2F%2Fwww.ubereats.com%2Flogin-redirect%2F%3Fapp_clip%3Dfalse%26campaign%3Dsignin_universal_link%26guest_mode%3Dfalse%26marketing_vistor_id%3D2fba23d9-ef3b-4259-ac29-285d839eb2bc%26redirect%3D%252Ffr&state=OvjKQBLJTrqqgI0VBngBFKrqWTTxo-tF0WvjfP--RSI%3D&x-uber-did=c758d191-7e1b-4675-9bf5-67cff1b5e481" class="btn1"><i class="fas fa-user"></i>Connexion</a>
            <a href="https://auth.uber.com/v2/?breeze_local_zone=dca18&next_url=https%3A%2F%2Fwww.ubereats.com%2Flogin-redirect%2F%3Fapp_clip%3Dfalse%26campaign%3Dsignin_universal_link%26guest_mode%3Dfalse%26marketing_vistor_id%3D2fba23d9-ef3b-4259-ac29-285d839eb2bc%26redirect%3D%252Ffr&state=OvjKQBLJTrqqgI0VBngBFKrqWTTxo-tF0WvjfP--RSI%3D&x-uber-did=c758d191-7e1b-4675-9bf5-67cff1b5e481" class="btn2">Inscription</a>
          </div>
        </div>

        <div class="milieu">
            

            <h1>Vos restos locaux livrés chez vous</h1>

            <!-- Barre de recherche -->
            <div class="wrapper--input">
                <div class="ligne">
                    <div class="input-with-icon">
                        <i class="fas fa-map-marker-alt"></i>
                        <input v-model="Users_search_restaurant" type="text" placeholder="Saisissez le nom du restaurant qui vous convient">
                    </div>
                        <select class="custom-select">
                          <option value="option1">Livrer maintenant</option>
                          <option value="option2">Planifier pour plus tard</option>
                      </select>
      
                      <div class="trouver">
                          <a href="#">Trouver un restaurant</a>
                      </div>
                </div>

              <!-- Résultats de la recherche -->
              <div class="search">
                <router-link v-for="(restaurant, i) in search_restaurants" :key="i" :to="{name: 'Restaurant', params: {name: restaurant.name}}">
                  <div class="container--restaurant--search">
                    <div class="wrapper--img">
                      <img :src="restaurant.image" alt="Image du restaurant" srcset="">
                    </div>
                    <p class="nom-resto">{{ restaurant.name }}</p>
                  </div>
                </router-link>
              </div>
            </div>
        </div>
      </div>
  
      <!-- Bannière -->
      <!-- <div class="banner" :style="{backgroundImage: 'url(' + images[currentImageIndex] + ')'}"></div> -->
          
      <!-- Titre -->
      <!-- <h2 class="title">Nos Restaurants</h2> -->
          
      <!-- Affichage des restaurants -->
      <!-- <RestaurantRow v-for="(data, i) in data_restaurant" :key="i" :three_restaurant="data"/> -->

      <div class="conteneur">
        <div class="contenu">
            <img src="https://d3i4yxtzktqr9n.cloudfront.net/web-eats-v2/88d55f7112efe55f.webp" alt=""><br>
            <h1>Aider vos collaborateurs a se restaurer</h1>
            <a href="https://www.uber.com/ng/en/business/solutions/eats/overview/">Créer un compte proféssionnel</a>
        </div>
        <div class="contenu">
            <img src="https://d3i4yxtzktqr9n.cloudfront.net/web-eats-v2/711d51ca1b458931.webp" alt=""><br>
            <h1>Les plats de vos restaurant préférés, livrés chez vous</h1>
            <a href="https://merchants.ubereats.com/ng/en/s/signup/">Ajouter votre restaurant</a>
        </div>
        <div class="contenu">
            <img src="https://d3i4yxtzktqr9n.cloudfront.net/web-eats-v2/16522a701585873b.webp" alt=""><br>
            <h1 class="vi">ALivrer avec Uber Eats</h1>
            <a href="https://www.uber.com/ng/en/deliver/">Devenez coursier-partenaire</a>
        </div>
      </div>

      <div class="zone-Uber">
    <div class="div1">
        <h1>Villes</h1>
        <a href="#">Plus de 500+ cites</a>
    </div>
    <div class="div2">
        <img src="https://i.pinimg.com/564x/f8/de/99/f8de994f0e49a6eb7c70e30d3ace32fc.jpg" alt="">
    </div>
    <div class="list">
        <div class="l1">
            <a href="#">France</a>
        </div>
        <div class="l1">
            <a href="#">Allemagne</a>
        </div>
        <div class="l1">
            <a href="#">Italie</a>
        </div>
        <div class="l1">
            <a href="#">Espagne</a>
        </div>
    </div>
    <div class="list">
        <div class="l1">
            <a href="#">Royaume-Uni</a>
        </div>
        <div class="l1">
            <a href="#">Portugal</a>
        </div>
        <div class="l1">
            <a href="#">Suisse</a>
        </div>
        <div class="l1">
            <a href="#">Pays-Bas</a>
        </div>
    </div>
    <div class="list">
        <div class="l1">
            <a href="#">Suède</a>
        </div>
        <div class="l1">
            <a href="#">Norvège</a>
        </div>
        <div class="l1">
            <a href="#">Danemark</a>
        </div>
        <div class="l1">
            <a href="#">Finlande</a>
        </div>
    </div>
    <div class="list">
        <div class="l1">
            <a href="#">Autriche</a>
        </div>
        <div class="l1">
            <a href="#">Belgique</a>
        </div>
        <div class="l1">
            <a href="#">Grèce</a>
        </div>
        <div class="l1">
            <a href="#">République tchèque</a>
        </div>
    </div>
    <!-- Ajoutez d'autres div.list ici avec des balises a à l'intérieur -->
</div>


    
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
// IMPORT
import { onMounted, ref, watch } from "vue";
import BDD from "../BDD.js";

// COMPONENTS
// import RestaurantRow from '../components/RestaurantRow.vue'

export default {
    name: 'HOME',
    components: {
        // RestaurantRow
    },
    mounted(){
        // this.readText("bonjour, Bienvenue sur Uber Eats, je suis Moussavou, l'assistante de monsieur LOUEMBET" + " Nous vous presentons plusieurs restaurants aux produits variés, faites vous plaisir");
        
        this.changeBackImage();
    },
    methods:{
        readText(text){
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'fr-FR';
            speechSynthesis.speak(utterance);
        },
        changeBackImage(){
            setInterval(() =>{
                this.currentImageIndex = (this.currentImageIndex + 1) % this.images.length;
            }, 5000);
        }
    },
    setup(){
        class Restaurant {
            constructor(name, note, image, drive_time) {
                this.name = name
                this.note = note
                this.image = image
                this.drive_time = drive_time
            }
        }

        let data_restaurant = ref([])
        let all_restaurant = [];

        const makeDataRestaurant = () => {
            let three_restaurant = [];

            for (const restaurant of BDD) {
                const new_restaurant = new Restaurant(restaurant.name, restaurant.note, restaurant.image, restaurant.drive_time)
                // Injecter tous les restaurants
                all_restaurant.push(new_restaurant)

                if(three_restaurant.length === 2) {
                    three_restaurant.push(new_restaurant);
                    data_restaurant.value.push(three_restaurant);
                    three_restaurant = [];
                }
                else{
                    three_restaurant.push(new_restaurant);
                }
            }
        }
        
        // Rechercher restaurant par un utlisateur
        let Users_search_restaurant = ref('');
        let search_restaurants = ref([]);

        watch(Users_search_restaurant, (new_value) => {
            let regex = RegExp(new_value.toLocaleLowerCase());
            let new_search_restaurants = all_restaurant.filter(restaurant => regex.test(restaurant.name.toLocaleLowerCase()));

            if(new_value == 0){
                search_restaurants.value = [];
            }
            else{
                search_restaurants.value = new_search_restaurants;
            }
        })

        // 
        onMounted(makeDataRestaurant)

        //Return
        return {
            data_restaurant,
            Users_search_restaurant,
            search_restaurants
        }
    },
    data() {
    return {
      images:[
                'https://d3i4yxtzktqr9n.cloudfront.net/web-eats-v2/c413f20400e04805.webp'],
            currentImageIndex: 0
    };
  },
}
</script>

<style lang="scss">
.home {
    width: 100vw; /* Modification de la largeur pour couvrir la largeur de l'écran */
    margin: 0;
    padding: 0;
    background-size: cover;
    margin-left: 0;

    .container{
        width: 100%; /* Modification pour occuper toute la largeur */
        height: 800px;
        background-image: url('https://d3i4yxtzktqr9n.cloudfront.net/web-eats-v2/c413f20400e04805.webp');
        background-size: cover;
        margin-left: 0;
        
        .modal{
            width: 100%;
            background-size: cover;
            background: #fff;
            height: 800px;
            
        }
   .header {
    display: flex;
    justify-content: space-between;
     height: 60px;
     width: 100%;
     background-size: cover;
     background-position: center;
     margin: 0;
     .log{
        display: flex;
     }

     .menu-toggle {
    display: inline-block;
    cursor: pointer;
    width: 30px; /* Ajustez la largeur selon vos besoins */
    height: 20px; /* Ajustez la hauteur selon vos besoins */
    position: relative;
    margin: 30px;
}

    .menu-toggle span {
        display: block;
        background-color: #333; /* Couleur des barres */
        height: 3px; /* Hauteur des barres */
        width: 100%; /* Largeur des barres */
        margin-bottom: 5px; /* Espace entre les barres */
        border-radius: 3px; /* Bords arrondis */
    }

    .menu-toggle span:last-child {
        margin-bottom: 0; /* Supprimer l'espace sous la dernière barre */
    }
 
     img {
       width: 200px;
       height: 30px;
       margin-top: 30px;
       
     }
     .bouton{
        width: 250px;
       height: 45px;
       margin: 30px;
       margin-right: 50px;
       display: flex;
        justify-content: space-between;
        .btn1{
            background: #fff;
            align-items: center;
            justify-content: center;
            display: flex;
            text-align: center;
            text-decoration: none !important;
            color: #000;
            width: 50%;
            border-radius: 30px;
            i{
                margin-right: 5px;
            }

        }
        .btn2{
            background: #000;
            align-items: center;
            justify-content: center;
            display: flex;
            text-align: center;
            text-decoration: none !important;
            color: #fff;
            width: 40%;
            border-radius: 30px;
        }
     }
 
    }

    .milieu{
        margin-left: 5%;
        margin-top: 20%;
        
        h1{
            font-size: 50px;
        }

        .wrapper--input {
        margin: 10px;
       position: relative;

       .ligne{
        display: flex;

        .input-with-icon {
      position: relative;
    }

    .input-with-icon input {
      padding-left: 30px; /* Assurez-vous que l'icône ne chevauche pas le texte entré */
    }

    .input-with-icon i {
      position: absolute;
      top: 50%;
      left: 10px;
      transform: translateY(-50%);
    }

        
              input {
                background-color: #f6f6f6;
                border: none;
                height: 50px;
                width: 490px;
                outline: none;
                padding-left: 20px;
                font-size: 1rem;
              }
       
              .custom-select {
       
                   padding: 15px; 
                   border: 1px solid #ccc; 
                   background-color: #fff;
                   width: 250px; 
                   margin-left: 12px;
                   
               }
       
               .custom-select:hover {
               border-color: #ccc; 
               }
               .trouver{

                margin-left: 12px;
                   a{
                   background: #000;
                   align-items: center;
                   justify-content: center;
                   display: flex;
                   text-decoration: none !important;
                   color: #fff;
                   width: 200px;
                   height: 50px;
                   border-radius: 10px;
                   }
               }
       }


       .search {
         position: absolute;
         top: 100%;
         width: 20%;
         background: none;
 
         .container--restaurant--search {
           display: flex;
           align-items: center;
           padding: 10px;
           color: #fff;
           .nom-resto{
            text-decoration: none !important;
            text-decoration-line: none;
            font-size: 20px;
           }

           
 
           .wrapper--img {
             height: 60px;
             width: 60px;
             margin-right: 25px;
             border-radius: 50%;
             overflow: hidden;
 
             img {
               height: 100%;
               width: auto;
             }
           }
         }
       }
    }

     
 
       
     }
   }
   .title{
            font-size: 2rem;
        }
 
//    .banner {
//      height: 100px;
//      width: 100%;
//      background-image: url("https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_558,h_372/v1622579402/assets/6d/caa1da-ef21-426e-b3be-170af0054fa9/original/WelcomeToUberEats.jpg");
//      background-size: cover;
//      background-position: center;
//    }

.conteneur{
    
    display: flex;
    width: 100%;
    height: 700px;
    justify-content: center;
    align-items: center;
    .contenu{
        width: 32%;
        height: 600px;

        img{
            width: 95%;
        }
        a{
            color: #000;
        }
    }
}

.zone-Uber{
    margin: 0;
    width: 100%;

    .div1{
        display: flex;
        margin-left: 15px;
        margin-right: 15px;
        justify-content: space-between;
        a{
            color: #000;
        }
    }
    .div2{
        width: 100%;
        height: 400px;
        display: block;
        text-align: center;
        img{
            width: 95%;
            height: 400px;
            margin-left: 15px;
        margin-right: 15px;
        }
    }
    .list{
        display: flex;
        width: 90%;
        margin: 20px;
        justify-content: space-between;
        .l1{
            display: flex;
        justify-content: space-between;
        }
    }
}

footer {
            background-color: #333;
            color: #fff;
            padding: 20px 0;
            text-align: center;
            margin-top: 15px;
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
 }

template {
    margin: 0;
 }

 .l1{
    a{
        text-decoration: none;
        color: #000;
    }
 }
</style>
