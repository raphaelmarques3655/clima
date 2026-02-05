// importar o React e os hooks useEffect e useState
import React, {useEffect, useState} from "react";

import {Image, StyleSheet, Text, View} from "react-native";

function App(): React.JSX.Element{

  // Estado que armazena o nome da cidade
  const [city, setCity] = useState<string>("Presidente Epitácio");

  // estado que armazena a umidade
const [humidity, setHumidity] = useState<string>("15");

// estado que armazena a condição do clima
const [condition, setCondition] = useState<string>("Ensolado");

// estado que armazena a probabilidade de chuva
const[rainProbability, setRainProbability] = useState<string>("30");

// estado que armazena a sensação térmica
const[feelsLike, setFeelslike] = useState<string>("41");

// estado que armazena a temperatura atual
const[temperatura, setTemperatura] = useState<string>("37");

// estado booleano para controlar se é dia ou de noite
const[night, setNigth] = useState<boolean>(false);

function isNight(){
  // obtém a hora atual(0 a 23)
  const hour = new Date().getHours();
  console.log(hour);

  // se for após 18hrs ou antes das 6hrs, considera noite
  if (hour >= 18 || hour < 6){
    setNigth(true);
  }
    else{
      setNigth(false);
    }
}

  // Hook que vai ser executado a cada minuto
  useEffect(() => {
    // Executando a verificação assim que o app abre
    isNight();

    // cria um intervalo que verifica a cada 1 minuto
    const intervalId = setInterval(()=> {
      isNight();
    }, 60000);

    // função de limpeza: remove o intervalo ao demonstrar o componente
    return() => {
      clearInterval(intervalId);
    };
  }, []);

// Renderização do componente
return (
  // Container principal com fundo dinamico (dia ou noite)
  <View
      style={[
      styles.container,
      styles.containerBgDay
    ]}
  >

    {/* cabeçalho com o nome da cidade*/}
    <View style={styles.header}>
    <Text style={styles.city}>{city}</Text>
   </View>
 

  {/* container com temperatura e ícone */}
  <View style={styles.detailsContainer}>
    <Text style={styles.temperatura}>{temperatura}</Text>
  <Image
  source={require('./assets/images/icon3.png')}
  style={styles.weatherIcon}
  />
  </View>

  {/* Informações adicionais do clima */}
  <View>  
    <Text style={styles.weatherCondition}>{condition}</Text>
    <Text style={styles.text}>Sensação Térmica: {feelsLike} °C</Text>
    <Text style={styles.text}>Probabilidade de chuva: {rainProbability}%</Text>
    <Text style={styles.text}>Umidade: {humidity}%</Text>
  </View>

  {/* Imagem decorativa no rodapé */}
  <Image
  source={require('./assets/images/cidade.png')}
  style={styles.bottomImage}
  />
  </View>
);

}
  //  Estilos do aplicativos
  const styles = StyleSheet.create({

  // Container principal
  container: {
    flex: 1,
    padding: 20
  },

  // cor de fundo durante o dia
  containerBgDay:{
    backgroundColor: '#09d3f2'
  },

  // cor de fundo durante a noite
  containerBgNight:{
  backgroundColor: '#333'
  },

  // Imagem fixa no rodapé da tela
  bottomImage:{
    width: '115%',
    position: 'absolute',
    bottom: 0,
    resizeMode: 'cover',
    height: '57%'
  },

  // cabeçalho
  header:{
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20
  },

  // Texto do nome da cidade
  city:{
    fontWeight:'bold',
    color: '#fff',
    fontSize: 25
  },
 
  // Ícone do clima
  weatherIcon:{
    width: 100,
    height: 100,
    alignSelf: 'flex-end',
    marginBottom: 20,
    flexDirection : 'row'
  },

  // container da temperatura
  detailsContainer:{
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  // Texto da condição climática
  weatherCondition:{
    fontSize: 18,
    fontWeight: 'bold',
    alignSelf: 'flex-end',
    marginBottom: 20,
    color: '#fff'
  },

  // Texto da temperatura
  temperatura:{
    fontSize: 55,
    marginBottom: 20,
    color: '#fff'
  },

  // Texto padrão das informações
  text:{
    fontSize: 17,
    color: '#fff',
    marginBottom: 10,
    fontStyle: 'italic'
  },

  //

 
});

// exporta o componente para o uso no app
export default App