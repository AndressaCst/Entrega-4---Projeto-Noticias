import axios from "axios";
import { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type Noticia = {
  id: number;
  titulo: string;
  conteudo: string;
};

export default function HomeScreen() {
  const [noticias, setNoticias] = useState<Noticia[]>([]);
  const [titulo, setTitulo] = useState("");
  const [conteudo, setConteudo] = useState("");

  async function buscarNoticias() {
    try {
      const response = await axios.get("http://192.168.15.6:3000/noticias");
      setNoticias(response.data);
    } catch (error) {
      console.log("Erro ao buscar notícias:", error);
    }
  }

  async function criarNoticia() {
    if (!titulo || !conteudo) {
      return;
    }

    try {
      await axios.post("http://192.168.15.6:3000/noticias", {
        titulo,
        conteudo,
      });

      setTitulo("");
      setConteudo("");
      buscarNoticias();
    } catch (error) {
      console.log("Erro ao criar notícia:", error);
    }
  }

  async function deletarNoticia(id: number) {
    try {
      await axios.delete(`http://192.168.15.6:3000/noticias/${id}`);
      buscarNoticias();
    } catch (error) {
      console.log("Erro ao deletar notícia:", error);
    }
  }

  useEffect(() => {
    buscarNoticias();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Notícias</Text>
      <TextInput
        style={styles.input}
        placeholder="Título da notícia"
        value={titulo}
        onChangeText={setTitulo}
      />

      <TextInput
        style={styles.input}
        placeholder="Conteúdo da notícia"
        value={conteudo}
        onChangeText={setConteudo}
      />

      <TouchableOpacity style={styles.botao} onPress={criarNoticia}>
        <Text style={styles.textoBotao}>Criar notícia</Text>
      </TouchableOpacity>

      <FlatList
        data={noticias}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitulo}>{item.titulo}</Text>
            <Text>{item.conteudo}</Text>
            <TouchableOpacity
              style={styles.botaoExcluir}
              onPress={() => deletarNoticia(item.id)}
            >
              <Text style={styles.textoExcluir}>Excluir</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text>Nenhuma notícia cadastrada.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  botao: {
    backgroundColor: "#000",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
  },
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    padding: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginBottom: 10,
  },
  cardTitulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  botaoExcluir: {
    marginTop: 12,
    backgroundColor: "#c0392b",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  textoExcluir: {
    color: "#fff",
    fontWeight: "bold",
  },
});
