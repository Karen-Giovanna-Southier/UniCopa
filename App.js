import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Image, View, Text, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';


const bandeiras = {
  MEX: require('./assets/mexico.png'),
  RSA: require('./assets/south africa.png'),
  KOR: require('./assets/south korea.png'),
  CZE: require('./assets/czech republic.png'),
};

const jogos = [
  {
    id: 1,
    grupo: 'Grupo A',
    hora_brasilia: '16:00',
    sigla_casa: 'MEX',
    sigla_fora: 'RSA',
    time_casa: 'México',
    time_fora: 'África do Sul',
    estadio: 'Estádio Azteca',
    cidade: 'Cidade do México',
    pais: 'México',
  },
  {
    id: 2,
    grupo: 'Grupo A',
    hora_brasilia: '23:00',
    sigla_casa: 'KOR',
    sigla_fora: 'CZE',
    time_casa: 'Coreia do Sul',
    time_fora: 'Tchéquia',
    estadio: 'Estádio Akron',
    cidade: 'Guadalajara',
    pais: 'México',
  },
];

export default function App() {
  return (
    <LinearGradient
      colors={['#0F2742', '#0F2742', '#091523']}
      style={styles.container}
    >
      <StatusBar style="light" />

      <ScrollView contentContainerStyle={styles.scroll}>

        
        <Image
          source={require('./assets/unicopa.png')}
          style={styles.logo}
        />

       
        <Text style={styles.titulo}>CALENDÁRIO</Text>

        
        <View style={styles.card}>

        
          <Text style={styles.data}>11/06</Text>

         <View style={styles.divisao} />
          {jogos.map((jogo, index) => (
            <View key={jogo.id}>

             
              {index > 0 && <View style={styles.divisor} />}

              
              <View style={styles.topoJogo}>
                <Text style={styles.grupo}>{jogo.grupo}</Text>
                <Text style={styles.confronto}>
                  {jogo.time_casa} x {jogo.time_fora}
                </Text>
              </View>

              <View style={styles.filaTimes}>

            
                <View style={styles.time}>
                  <Image
                    source={bandeiras[jogo.sigla_casa]}
                    style={styles.bandeira}
                  />
                  <Text style={styles.sigla}>{jogo.sigla_casa}</Text>
                </View>

             
                <View style={styles.horario}>
                  <Text style={styles.hora}>{jogo.hora_brasilia}</Text>
                  <Text style={styles.vs}>vs</Text>
                </View>

               
                <View style={styles.time}>
                  <Image
                    source={bandeiras[jogo.sigla_fora]}
                    style={styles.bandeira}
                  />
                  <Text style={styles.sigla}>{jogo.sigla_fora}</Text>
                </View>

              </View>

            
         <View style={styles.divisor} />
              <View style={styles.local}>
                <Text style={styles.textoLocal}>{jogo.estadio}</Text>
                <Text style={styles.textoLocal}>
                  {jogo.cidade} • {jogo.pais}
                </Text>
                
              </View>

            </View>
          ))}

        </View>

      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  logo: {
    width: 163,
    height: 40,
    marginTop: 23,
    resizeMode: 'contain',
  },
  titulo: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 16,
  },
  card: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#2a3f5a',
    borderRadius: 18,
    padding: 16,
  },
  data: {
    color: '#ffdc18',
    fontWeight: '700',
    fontSize: 16,
    marginBottom: 12,
  },
  divisor: {
    height: 1,
    backgroundColor: '#2a3f5a',
    marginVertical: 16,
  },
    divisao: {
    height: 1,
    backgroundColor: '#2a3f5a',
    marginBottom: 12,
    marginTop: -4,
    marginHorizontal: -16
  },
  topoJogo: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  grupo: {
    color: '#bcb8b8',
    fontSize: 12,
    fontWeight: '700',
  },
  confronto: {
    color: '#bcb8b8',
    fontSize: 12,
    fontWeight: '500',
  },
  filaTimes: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 40,
    marginBottom: 12,
  },
  time: {
    alignItems: 'center',
    gap: 6,
  },
  bandeira: {
    width: 40,
    height: 40,
  },
  sigla: {
    color: '#f4f4f4',
    fontWeight: '700',
    fontSize: 14,
  },
  horario: {
    alignItems: 'center',
  },
  hora: {
    color: '#f4f4f4',
    fontWeight: '700',
    fontSize: 16,
  },
  vs: {
    color: '#bcb8b8',
    fontSize: 12,
  },
  local: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textoLocal: {
    color: '#969696',
    fontSize: 12,
    fontWeight: '500'
  },
});
