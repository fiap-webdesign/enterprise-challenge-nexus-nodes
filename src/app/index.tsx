import Constants from "expo-constants";
import { Image, ImageBackground, StatusBar, StyleSheet, Text, View } from "react-native";
import { Button } from "../../components/button";
import { Navbar } from "../../components/Navbar";

export default function Index() {
return (
    <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        <View style={styles.header}>
            <Image source={require('../../assets/images/Logo.png')} style={styles.logo} />
        </View>
        
        <View style={styles.contentContainer}>
            <View style={styles.imageWrapper}>
                <ImageBackground 
                    source={require('../../assets/images/mulher.png')} 
                    style={styles.mulherBackground}
                />
                {/* Camada de posicionamento que ocupa toda a imagem */}
                <View style={styles.overlayContainer}>
                    {/* Caixa interna que contém o fundo cinza e os textos */}
                    <View style={styles.textWrapper}>
                        <Text style={styles.subtitleText}>Alongamento</Text>
                        <Text style={styles.textOnImage}>EXERCÍCIO DE HOJE</Text>
                        <Button/>
                    </View>
                </View>
            </View>
        </View>

        {/* Barra de navegação adicionada no final */}
        <Navbar />
    </View>
);

}

const styles = StyleSheet.create({
container: {
    flex: 1,
    backgroundColor: "#fff",
},
header: {
    backgroundColor: "#592549",
    paddingTop: Constants.statusBarHeight + 5,
    paddingBottom: 10,
    width: '100%',
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20, // Arredonda o canto inferior esquerdo
    borderBottomRightRadius: 20, // Arredonda o canto inferior direito
},
logo: {
    width: 80,
    height: 40, 
    resizeMode: 'contain',
},
mulherBackground: { 
    width: '100%',
    height: '100%',
},
imageWrapper: {
    width: '105%',
    flex: 1, // Faz a imagem preencher o espaço disponível no contêiner
    borderRadius: 20,
    overflow: 'hidden',
},
contentContainer: {
    flex: 1, // Faz o contêiner ocupar o espaço restante
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
},
overlayContainer: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0, // Ocupa todo o espaço do pai
    justifyContent: 'flex-end', // Alinha o conteúdo na parte de baixo
    alignItems: 'center',
    padding: 30,
},
textWrapper: {
    // Estilos da caixa cinza que envolve o texto
    backgroundColor: 'rgba(248, 248, 248, 0.52)',
    borderRadius: 22,
    borderWidth: 2, 
    borderColor: 'rgba(255, 255, 255, 0.8)',
    padding: 20,
    alignItems: 'center',
},
textOnImage: {
    color: '#592549',
    fontSize: 44,
    fontWeight: 'bold',
    marginBottom: 10,
    fontStyle: 'italic',
    textAlign: 'center',
},
subtitleText: {
    fontSize: 15,
    color: '#592549',
    marginBottom: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    width: 130,
    height:27,
    textAlign: 'center',
    borderRadius: 10,
    borderWidth: 2,
    borderColor:'#592549',
    padding: 2,
}

});