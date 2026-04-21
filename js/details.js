/* DATABASE (مؤقت) */
const movies = {
   1: {
    title: "The Little Mermaid",
    director: "Rob Marshall",
    year: "2023",
    genre: "Fantasy, Family",
    rating: "7.2/10",
    poster: "assets/images/m1.png",
    desc: "A young mermaid makes a deal with a sea witch to trade her beautiful voice for human legs so she can discover the world above water."
  },  
  
  2: {
    title: "The Nutcracker and the Four Realms",
    director: "Lasse Hallström",
    year: "2018",
    genre: "Fantasy, Adventure",
    rating: "5.6/10",
    poster: "assets/images/m2.png",
    desc: "A young girl is transported into a magical world of gingerbread soldiers and an army of mice."
  },

   3: {
    title: "Maleficent",
    director: "Robert Stromberg",
    year: "2014",
    genre: "Fantasy, Action",
    rating: "6.9/10",
    poster: "assets/images/m3.png",
    desc: "A vengeful fairy is driven to curse an infant princess, only to discover that the child may be the one person who can restore peace to their troubled land."
  },
  
   4: {
    title: "Avatar",
    director: "James Cameron",
    year: "2009",
    genre: "Science Fiction, Action",
    rating: "7.8/10",
    poster: "assets/images/m4.png",
    desc: "Avatar is set in the mid-22nd century on the fictional planet of Pandora. The story follows Jake Sully, a former Marine who becomes paralyzed and takes part in the Avatar Program. The program enables humans to remotely control genetically engineered bodies called avatars to interact with the indigenous humanoid species, the Na'vi. As Jake becomes more immersed in the Na'vi culture, he finds himself torn between loyalty to the human corporation exploiting Pandora's resources and his growing love for a Na'vi woman named Neytiri. The movie explores themes of environmentalism, colonization, and the clash of cultures."
  },

   5: {
    title: "Mulan",
    director: "Niki Caro",
    year: "2020",
    genre: "Action, Drama",
    rating: "5.8/10",
    poster: "assets/images/m5.png",
    desc: "A young Chinese maiden disguises herself as a male warrior in order to save her father."
  },

   6: {
    title: "The BFG",
    director: "Steven Spielberg",
    year: "2016",
    genre: "Family, Fantasy",
    rating: "6.3/10",
    poster: "assets/images/m6.png",
    desc: "An orphan human girl befriends a benevolent giant who takes her to Giant Country, where they attempt to stop the man-eating giants that are invading the human world."
  },

   7: {
    title: "Aladdin",
    director: "Guy Ritchie",
    year: "2019",
    genre: "Fantasy, Adventure",
    rating: "6.9/10",
    poster: "assets/images/m7.png",
    desc: "A kind-hearted street urchin and a power-hungry Grand Vizier vie for a magic lamp that has the power to make their deepest wishes come true."
  },

   8: {
    title: "Spider-Man: Homecoming",
    director: "Jon Watts",
    year: "2017",
    genre: "Action, Sci-Fi",
    rating: "7.4/10",
    poster: "assets/images/m8.png",
    desc: "Peter Parker balances his life as an ordinary high school student in Queens with his superhero alter-ego Spider-Man."
  },

   9: {
    title: "Beauty and the Beast",
    director: "Bill Condon",
    year: "2017",
    genre: "Family, Fantasy",
    rating: "7.1/10",
    poster: "assets/images/m9.png",
    desc: "A selfish Prince is cursed to become a monster for the rest of his life, unless he learns to fall in love with a beautiful young woman he keeps prisoner."
  },

   10: {
    title: "Harry Potter and the Goblet of Fire",
    director: "Mike Newell",
    year: "2005",
    genre: "Fantasy, Adventure",
    rating: "7.7/10",
    poster: "assets/images/m10.png",
    desc: "Harry Potter finds himself competing in a hazardous tournament between rival schools of magic, but he is distracted by recurring nightmares."
  },

   11: {
    title: "Alice in Wonderland",
    director: "Tim Burton",
    year: "2010",
    genre: "Fantasy, Adventure",
    rating: "6.4/10",
    poster: "assets/images/m11.png",
    desc: "Nineteen-year-old Alice returns to the magical world from her childhood adventure, where she reunites with her old friends and learns of her true destiny."
  },

   12: {
    title: "A Fairy Tale After All",
    director: "Erik Peter Carlson",
    year: "2022",
    genre: "Family, Fantasy",
    rating: "5.0/10",
    poster: "assets/images/m12.png",
    desc: "A stubborn teenage girl finds herself confronted by whimsical characters when she is transported into a world of magic and fairytales."
  }
};

/* قراءة ID */
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

/* عرض البيانات */
if (movies[id]) {
  document.getElementById("title").textContent = movies[id].title;
  document.getElementById("director").textContent = movies[id].director;
  document.getElementById("year").textContent = movies[id].year;
  document.getElementById("genre").textContent = movies[id].genre;
  document.getElementById("rating").textContent = movies[id].rating;
  document.getElementById("poster").src = movies[id].poster;
  document.getElementById("desc").textContent = movies[id].desc;
}