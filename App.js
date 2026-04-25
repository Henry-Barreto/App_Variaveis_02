import React from "react"; 
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from "react-native";

const App = () => {
  const corFundoHeader = '#1a1a1a';
  const corFundoCorpo = '#f4f4f4';
  const corDourado = '#c5a059';
  const corTextoEscuro = '#2c2c2c';
  const tamanhoTitulo = 22;
  const tamanhoDescricao = 14;

  const info1 = "O Maculado: O protagonista que busca restaurar o Elden Ring e se tornar o Lorde Prístino";
  const info2 = "Melina: A Donzela do Dedo que guia o jogador, oferecendo a habilidade de converter runas em poder.";
  const info3 = "Malenia: Espada de Miquella. Um dos chefes mais icônicos e desafiadores das Terras Intermédias.";

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: corFundoHeader }}>
      <ScrollView>
        <View style={[styles.header, { backgroundColor: corFundoHeader }]}>
          <View style={styles.headerTop}>
            <View style={styles.perfilIcon}></View>
            <View style={styles.notificacaoIcon}></View>
          </View>
         
          <Text style={[styles.introText, { color: '#fff', fontSize: tamanhoDescricao }]}>
            Nas Terras Intermédias governadas pela Rainha Marika, a Eterna, o Anel Prístino foi destruído.
          </Text>
        </View>

        <View style={[styles.body, { backgroundColor: corFundoCorpo }]}>
          
          <Text style={[styles.sectionTitle, { color: corTextoEscuro }]}>Categorias</Text>
          
          <View style={styles.categoriasRow}>
            <View style={[styles.catIcon, { backgroundColor: '#e67e22' }]} />
            <View style={[styles.catIcon, { backgroundColor: '#9b59b6' }]} />
            <View style={[styles.catIcon, { backgroundColor: '#1abc9c' }]} />
          </View>

          <Text style={[styles.sectionTitle, { color: corTextoEscuro }]}>Personagens & Lore</Text>

          
          <View style={styles.itemRow}>
            <Image
              source={require('./img/foto1.jpg')}
              style={styles.imagePlaceholder}
            />
            <View style={styles.textContainer}>
              <Text style={{ fontSize: tamanhoDescricao, color: corTextoEscuro }}>{info1}</Text>
            </View>
          </View>
          <View style={[styles.progressBar, { backgroundColor: corDourado, width: '80%' }]} />

          
          <View style={styles.itemRow}>
            <Image
              source={require('./img/foto2.jpg')}
              style={styles.imagePlaceholder}
            />
            <View style={styles.textContainer}>
              <Text style={{ fontSize: tamanhoDescricao, color: corTextoEscuro }}>{info2}</Text>
            </View>
          </View>
          <View style={[styles.progressBar, { backgroundColor: '#3498db', width: '60%' }]} />

        
          <View style={styles.itemRow}>
            <Image
              source={require('./img/foto3.jpg')}
              style={styles.imagePlaceholder}
            />
            <View style={styles.textContainer}>
              <Text style={{ fontSize: tamanhoDescricao, color: corTextoEscuro }}>{info3}</Text>
            </View>
          </View>
          <View style={[styles.progressBar, { backgroundColor: '#e74c3c', width: '90%' }]} />

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  header: {
    padding: 25,
    paddingBottom: 40,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  perfilIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.3)' },
  notificacaoIcon: { width: 25, height: 25, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 5 },
  introText: {
    lineHeight: 20,
    opacity: 0.9,
  },
  body: {
    flex: 1,
    marginTop: -25, 
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginVertical: 15,
  },
  categoriasRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  catIcon: { width: 60, height: 60, borderRadius: 15 },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
  },
  imagePlaceholder: {
    width: 100,
    height: 70,
    borderRadius: 10,
    backgroundColor: '#ccc',
  },
  textContainer: {
    flex: 1,
    marginLeft: 15,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    marginTop: 10,
    marginLeft: 115, 
  }
});

export default App;