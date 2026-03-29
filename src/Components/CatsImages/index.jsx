import { useEffect, useState } from "react";
import styles from "./styles.module.css";
import axios from "axios";
const URL = "https://api.thecatapi.com/v1/images/search";
function CatsImages() {
  const [image, setImage] = useState("");
  const fetchCats = async () => {
    try {
      const response = await axios.get(URL);
      setImage(response.data[0].url);
    } catch (error) {
      console.log("Ошибка загрузки изображения: ", error);
    }
  };
  useEffect(() => {
    fetchCats();
  }, []);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Random Cat photo:</h2>
      {image && <img src={image} className={styles.image} alt="Cat photo" />}
      <button onClick={fetchCats} className={styles.btn}>
        Show another cat
      </button>
    </div>
  );
}
export default CatsImages;
