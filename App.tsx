import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import {
  createNativeStackNavigator,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";

type RootStackParamList = {
  Home: undefined;
  Details: undefined;
  Movies: undefined;
};

type Movie = {
  id: string;
  title: string;
  releaseYear: string;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

type HomeProps = NativeStackScreenProps<RootStackParamList, "Home">;
type DetailsProps = NativeStackScreenProps<RootStackParamList, "Details">;

function HomeScreen({ navigation }: HomeProps) {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.pageContent}>
        <Text style={styles.eyebrow}>Catálogo</Text>
        <Text style={styles.title}>Lista de Filmes</Text>
        <Text style={styles.text}>
          Encontre uma seleção de filmes e confira o ano de lançamento de cada
          título.
        </Text>
        <AppButton
          title="Ver informações"
          onPress={() => navigation.navigate("Details")}
        />
      </View>
    </SafeAreaView>
  );
}

function DetailsScreen({ navigation }: DetailsProps) {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.pageContent}>
        <Text style={styles.eyebrow}>Sobre</Text>
        <Text style={styles.title}>Detalhes</Text>
        <Text style={styles.text}>
          Nesta área você pode acessar a lista de filmes disponíveis no
          catálogo.
        </Text>
        <View style={styles.buttonGroup}>
          <AppButton
            title="Listar filmes"
            onPress={() => navigation.navigate("Movies")}
          />
          <AppButton
            title="Voltar"
            onPress={() => navigation.goBack()}
            variant="secondary"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

type AppButtonProps = {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
};

function AppButton({ title, onPress, variant = "primary" }: AppButtonProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        variant === "secondary" && styles.secondaryButton,
        pressed && styles.buttonPressed,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.buttonText,
          variant === "secondary" && styles.secondaryButtonText,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

function MoviesScreen() {
  const [isLoading, setLoading] = useState(true);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [error, setError] = useState("");

  const getMovies = async () => {
    try {
      const response = await fetch("https://reactnative.dev/movies.json");
      const json = await response.json();
      setMovies(json.movies);
    } catch (err) {
      setError("Nao foi possivel carregar os filmes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMovies();
  }, []);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.screen}>
        <ActivityIndicator size="large" />
        <Text style={styles.text}>Carregando catálogo...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.screen}>
        <Text style={styles.title}>Erro</Text>
        <Text style={styles.text}>{error}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.listScreen}>
      <View style={styles.listHeader}>
        <Text style={styles.eyebrow}>Filmes</Text>
        <Text style={styles.listTitle}>Catálogo disponível</Text>
      </View>
      <FlatList
        data={movies}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.movieItem}>
            <Text style={styles.movieTitle}>{item.title}</Text>
            <Text style={styles.movieYear}>{item.releaseYear}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: "#f7f8fb" },
          headerShadowVisible: false,
          headerTitleStyle: { color: "#111827", fontWeight: "700" },
          contentStyle: { backgroundColor: "#f7f8fb" },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Início" }}
        />
        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={{ title: "Detalhes" }}
        />
        <Stack.Screen
          name="Movies"
          component={MoviesScreen}
          options={{ title: "Filmes" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f7f8fb",
  },
  pageContent: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingBottom: 48,
  },
  listScreen: {
    flex: 1,
    backgroundColor: "#f7f8fb",
  },
  eyebrow: {
    marginBottom: 8,
    color: "#007aff",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0,
    textTransform: "uppercase",
  },
  title: {
    marginBottom: 12,
    color: "#111827",
    fontSize: 32,
    fontWeight: "700",
    textAlign: "left",
  },
  text: {
    marginBottom: 24,
    color: "#6b7280",
    fontSize: 16,
    lineHeight: 23,
    textAlign: "left",
  },
  buttonGroup: {
    gap: 12,
    width: "100%",
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 50,
    paddingHorizontal: 18,
    borderRadius: 14,
    backgroundColor: "#007aff",
  },
  secondaryButton: {
    backgroundColor: "#eef5ff",
  },
  buttonPressed: {
    opacity: 0.75,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  secondaryButtonText: {
    color: "#007aff",
  },
  listHeader: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 6,
  },
  listTitle: {
    color: "#111827",
    fontSize: 28,
    fontWeight: "700",
  },
  listContent: {
    padding: 20,
    gap: 12,
  },
  movieItem: {
    padding: 18,
    borderRadius: 16,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e7eaf0",
  },
  movieTitle: {
    color: "#111827",
    fontSize: 18,
    fontWeight: "700",
  },
  movieYear: {
    marginTop: 4,
    color: "#6b7280",
    fontSize: 14,
  },
});
