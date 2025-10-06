 /*
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
 */

/*import React, { Component } from "react";

import {View, StyleSheet, Image, Text, TouchableOpacity} from "react-native";

class App extends Component{

constructor(props){
  super(props);
  this.state={
    numero: 0,
    botao:"VAI"
  };

  //variabel do timer do relogio
  this.timer = null
  this.vai=this.vai.bind(this);
  this.limpar = this.limpar.bind(this);
  }
    vai(){

      if(this.timer != null){
      //aqui vai parar o timer
      clearInterval(this.timer)
      this.timer = null;

      this.setState({botao: 'Vai'})
    }else{
      //comeca girar o timer
        this.timer = setInterval(()=> {
      this.setState({numero: this.state.numero + 0.1})
    },100)

    this.setState({botao: 'Parar'})
    }

}

limpar(){
    if(this.timer != null){
        //aqui vai parar o timer
        clearInterval(this.timer)
        this.timer = null;
      }
      this.setState({
        numero:0,
        botao: 'Vai'   
      })
    }

render(){
  return(
    <View style={styles.container}>
        <Image
        source={require('./imagens/cronometro.png')}
        style={styles.cronometro}
        />

        <Text style={styles.timer}>{this.state.numero.toFixed(1)}</Text>

        <View style={styles.btnArea}>
            <TouchableOpacity style={styles.btn} onPress={this.vai}>
               <Text style={styles.btnTexto}>{this.state.botao}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btn} onPress={this.limpar}>
                <Text style={styles.btnTexto}>Limpar</Text>
            </TouchableOpacity>

        </View>

      </View>
    );
  }
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    alignItems:'center',
    justifyContent: "center",
    backgroundColor: "#00aeef"
  },
  timer:{
    marginTop: -160,
    color: "#fff",
    fontSize: 65,
    fontWeight: 'bold'
  },
  btnArea:{
    flexDirection: 'row',
    margin: 70,
    height:40
  },

  btn:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF",
    height:40,
    margin: 17,
    borderRadius:9
  },

  btnTexto:{
    fontSize:20,
    fontWeight: 'bold',
    color: '#00aeef'
  }

});

export default App;
 */




// import React, { Component } from 'react';
// import { View, Text, StyleSheet,ScrollView } from 'react-native';


// class App extends Component {
//   render() {
//     return (
//       <View style={styles.container}>

//         {/*showsVerticalScrollIndicator={false} irá sumir a barra */}
//         {/*horizontal={true} para um scroll na laterar precisa colocar uma largur, e precisa colocar  */}
//         <ScrollView horizontal= {false}>
//         <View style={styles.box1}></View>
//         <View style={styles.box2}></View>
//         <View style={styles.box3}></View>
//         <View style={styles.box4}></View>
//         </ScrollView>
//       </View>
//     );
//   }
// }

// const styles = StyleSheet.create({
//     container:{
//         flex: 1,
//     },
//     box1:{
//         backgroundColor:'red',
//         height:250,
//         // width:150
//     },
//     box2:{
//         backgroundColor:'green',
//         height:250,
//         // width:150
//     },
//     box3:{
//         backgroundColor:'yellow',
//         height:250,
//         // width:150
//     },
//     box4:{
//         backgroundColor:'blue',
//         height:250,
//         // width:150
//     },
// })
/*
import React, { Component } from 'react';
import { View, Text, StyleSheet,FlatList} from 'react-native';


class App extends Component {
    constructor(props){
        super(props);
        this.state ={
            feed:[
                {id:'1',nome:'Matheus', idade:50, email: 'matheus@matheus.com'},
                {id:'2',nome:'Joao', idade:22, email: 'joao@joao.com'},
                {id:'3',nome:'Henrique', idade:39, email: 'henrique@henrique.com'},
                {id:'4',nome:'Paulo', idade:30, email: 'paulo@paulo.com'}
            ]
        }
    }

  render() {
    return (
      <View style={styles.container}>
            <FlatList
            data={this.state.feed}
            keyExtractor={(item)=> item.id}
            renderItem={({item})=> <Pessoa data={item}/>}
            />
      </View>
    );
  }
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
    },
    areaPessoa:{
        backgroundColor:'#222',
        height:200,
        marginBottom:15
   },
   textoPessoa:{
    color:'#FFF',
    fontSize:20,
   }

})



class Pessoa extends Component{
    render(){
        return(
            <View style={styles.areaPessoa}>
                <Text style={styles.textoPessoa}>Nome:{this.props.data.nome}</Text>
                <Text style={styles.textoPessoa}>Idade:{this.props.data.idade}</Text>
                <Text style={styles.textoPessoa}>Email:{this.props.data.email}</Text>
            </View>
        )
    }
}

export default App;
*/
/*
import React, { Component } from 'react';
import { View, StyleSheet, ScrollView, Image } from 'react-native';

class App extends Component {
  render() {
    return (
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={true}>
          <Image
            style={styles.imagem}
            source={{ uri: 'https://picsum.photos/400/250?1' }}
          />
          <Image
            style={styles.imagem}
            source={{ uri: 'https://picsum.photos/400/250?2' }}
          />
          <Image
            style={styles.imagem}
            source={{ uri: 'https://picsum.photos/400/250?3' }}
          />
          <Image
            style={styles.imagem}
            source={{ uri: 'https://picsum.photos/400/250?4' }}
          />
        </ScrollView>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imagem: {
    height: 250,
    marginBottom: 20,
  },
});

export default App;
*/
/*
import React, { Component } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';

class App extends Component {
  render() {
    return (
      <View style={styles.container}>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={true}>
          <View style={styles.vermelho}></View>
          <View style={styles.azul}></View>
          <View style={styles.verde}></View>
          <View style={styles.amarelo}></View>
          <View style={styles.laranja}></View>
        </ScrollView>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  vermelho: {
    backgroundColor: 'red',
    width: 200,
    height: 200,
    marginRight: 20,
  },
  azul: {
    backgroundColor: 'blue',
    width: 200,
    height: 200,
    marginRight: 20,
  },
  verde: {
    backgroundColor: 'green',
    width: 200,
    height: 200,
    marginRight: 20,
  },
  amarelo: {
    backgroundColor: 'yellow',
    width: 200,
    height: 200,
    marginRight: 20,
  },
  laranja: {
    backgroundColor: 'orange',
    width: 200,
    height: 200,
    marginRight: 20,
  },
});

export default App;
*/
/*
import React, { Component } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      produtos: [
        { id: '1', nome: 'Camiseta', preco: 49.99, estoque: 12 },
        { id: '2', nome: 'Calça Jeans', preco: 89.9, estoque: 5 },
        { id: '3', nome: 'Tênis', preco: 199.99, estoque: 7 },
        { id: '4', nome: 'Boné', preco: 29.9, estoque: 20 },
      ],
    };
  }

  render() {
    return (
      <View style={styles.container}>
        <FlatList
          data={this.state.produtos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <Produto data={item} />}
        />
      </View>
    );
  }
}

class Produto extends Component {
  render() {
    return (
      <View style={styles.caixa}>
        <Text style={styles.texto}>Produto: {this.props.data.nome}</Text>
        <Text style={styles.texto}>Preço: R$ {this.props.data.preco}</Text>
        <Text style={styles.texto}>Estoque: {this.props.data.estoque}</Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  caixa: {
    backgroundColor: '#444',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
  texto: {
    color: '#FFF',
    fontSize: 18,
  },
});

export default App;
*/


import React, { Component } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      alunos: [
        { id: '1', nome: 'Ana', curso: 'React Native', nota: 9.5 },
        { id: '2', nome: 'Carlos', curso: 'Python', nota: 8.0 },
        { id: '3', nome: 'Mariana', curso: 'Banco de Dados', nota: 7.8 },
        { id: '4', nome: 'Lucas', curso: 'Ciência de Dados', nota: 9.0 },
      ],
    };
  }

  render() {
    return (
      <View style={styles.container}>
        <FlatList
          data={this.state.alunos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <Aluno data={item} />}
        />
      </View>
    );
  }
}

class Aluno extends Component {
  render() {
    return (
      <View style={styles.caixa}>
        <Text style={styles.texto}>Nome: {this.props.data.nome}</Text>
        <Text style={styles.texto}>Curso: {this.props.data.curso}</Text>
        <Text style={styles.texto}>Nota: {this.props.data.nota}</Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  caixa: {
    backgroundColor: '#003366',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
  texto: {
    color: '#FFF',
    fontSize: 18,
  },
});

export default App;



