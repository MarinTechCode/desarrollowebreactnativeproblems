import React, { Component } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TextInput,
  Button,
  StyleSheet,
  Alert,
} from 'react-native';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      nombre: '',
      apellido: '',
      email: '',
      telefono: '',
      descripcion: '',
      mostrarPerfil: false,
      mensajeAprobacion: 'Perfil creado con éxito',
    };
  }

  manejarCambioNombre = (texto) => {
    this.setState({
      nombre: texto,
      mostrarPerfil: false,
      mensajeAprobacion: 'Información actualizada',
    });
  };

  manejarCambioApellido = (texto) => {
    this.setState({
      apellido: texto,
      mostrarPerfil: false,
      mensajeAprobacion: 'Información actualizada',
    });
  };

  manejarCambioEmail = (texto) => {
    this.setState({
      email: texto,
      mostrarPerfil: false,
      mensajeAprobacion: 'Información actualizada',
    });
  };

  manejarCambioTelefono = (texto) => {
    this.setState({
      telefono: texto,
      mostrarPerfil: false,
      mensajeAprobacion: 'Información actualizada',
    });
  };

  manejarCambioDescripcion = (texto) => {
    this.setState({
      descripcion: texto,
      mostrarPerfil: false,
      mensajeAprobacion: 'Información actualizada',
    });
  };

  guardarPerfil = () => {
    const {nombre,apellido, email, telefono, descripcion} = this.state;
    //Validar que los campos obligatorios no esten vacios
    if(!nombre.trim() || !apellido.trim() || !email.trim()) {
      Alert.alert(
        'campos vacios',
        'los campos nombre, apellido y email no pueden estar vacios',
        [{text: 'OK'}]
      );
     
      return;
    }

    //validar correo
      if(!email.includes('@')){
        Alert.alert(
        'email invalido',
        'por favor ingresar un correo valido',
        [{text: 'OK'}]
        );
        return;
      }

  };
  

  limpiarFormulario = () => {
    this.setState({
      nombre: '',
      apellido: '',
      email: '',
      telefono: '',
      descripcion: '',
      mostrarPerfil: false,
      mensajeAprobacion: 'Campos limpiados',
    });

    Alert.alert(
      'Formulario limpiado',
      'Todos los campos han sido borrados',
      [{ text: 'OK' }]
    );
  };

  render() {
    const { nombre, apellido, email, telefono, descripcion } = this.state;

    return (
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Image
            source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX9tvpYaY-4X-gGi936erArPCXM32KfifE1Q&s' }}
            style={styles.imagen}
            resizeMode="cover"
          />
          <Text style={styles.titulo}>Mi Perfil de Usuario</Text>

        </View>

        <View style={styles.formulario}>
          <Text style={styles.label}>Nombre</Text>
          <TextInput
            value={nombre}
            onChangeText={this.manejarCambioNombre}
            placeholder="Ingresa tu nombre"
            placeholderTextColor="#999"
            style={styles.input}
          />

          <Text style={styles.label}>Apellido</Text>
          <TextInput
            value={apellido}
            onChangeText={this.manejarCambioApellido}
            placeholder="Ingresa tu apellido"
            placeholderTextColor="#999"
            style={styles.input}
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            value={email}
            onChangeText={this.manejarCambioEmail}
            placeholder="Ingresa tu email"
            placeholderTextColor="#999"
            style={styles.input}
          />

          <Text style={styles.label}>Teléfono</Text>
          <TextInput
            value={telefono}
            onChangeText={this.manejarCambioTelefono}
            placeholder="Ingresa tu teléfono"
            placeholderTextColor="#999"
            style={styles.input}
            keyboardType= 'numeric'
          />

          <Text style={styles.label}>Descripción</Text>
          <TextInput
            value={descripcion}
            onChangeText={this.manejarCambioDescripcion}
            placeholder="Cuéntanos algo sobre ti"
            placeholderTextColor="#999"
            style={[styles.input, styles.textArea]}
            multiline
          />
        </View>

        <View style={styles.botones}>
          <View style={styles.boton}>
            <Button
              title="Guardar Perfil"
              onPress={this.guardarPerfil}
              color="#2c7be5"
            />
          </View>
          <View style={styles.boton}>
            <Button
              title="Limpiar Campos"
              onPress={this.limpiarFormulario}
              color="#d9534f"
            />
          </View>
        </View>
      </ScrollView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa', // un gris medio medio clarito ( no parece xd)
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 25,
  },
  imagen: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#2c7be5',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#212529',
  },
  subtitulo: {
    fontSize: 14,
    color: '#6c757d',
    marginTop: 5,
  },
  formulario: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ced4da',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    fontSize: 14,
    color: '#212529',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  botones: {
    marginTop: 10,
  },
  boton: {
    marginBottom: 10,
  },
});

export default App;