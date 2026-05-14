import { Text, ScrollView } from "react-native";
import styles from "./css/style";
import HeaderImage from "./components/HeaderImage";
import CourseCard from "./components/CourseCard";
import ButtonArea from "./components/ButtonArea";

export default function DashBoard() {
  return (
    <ScrollView contentContainerStyle={styles.dashboardContainer}>
      <HeaderImage />

      <Text style={styles.titulo}>
        Cursos em Destaque
      </Text>

      <CourseCard
        title="Java Completo"
        describe="Do básico ao avançado com projetos"
        likes={200}
        image={require("../assets/java.jpg")}
      />

      <CourseCard
        title="Desenvolvimento Web"
        describe="Criação de sites modernos"
        likes={167}
        image={require("../assets/desenvolvimentoWeb.jpg")}
      />

      <CourseCard
        title="Design com Figma"
        describe="UI/UX profissional"
        likes={115}
        image={require("../assets/figma.avif")}
      />
      <ButtonArea text="Sair" href="/login" />
    </ScrollView>
  );
}