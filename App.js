import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function App() {
    // 👉 State background cho component cha
    const [bgColor, setBgColor] = useState('green');

    return (
        <View style={[styles.container, { backgroundColor: bgColor }]}>

            <ColorButton text="GREEN" color="green" onPress={setBgColor} />
            <ColorButton text="BLUE" color="blue" onPress={setBgColor} />
            <ColorButton text="BROWN" color="brown" onPress={setBgColor} />
            <ColorButton text="YELLOW" color="yellow" onPress={setBgColor} />
            <ColorButton text="RED" color="red" onPress={setBgColor} />
            <ColorButton text="BLACK" color="black" onPress={setBgColor} />

        </View>
    );
}

// Component button con
const ColorButton = ({ text, color, onPress }) => {
    return (
        <TouchableOpacity
            style={[styles.button, { backgroundColor: color }]}
            onPress={() => onPress(color)}
        >
            <Text style={styles.text}>{text}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,

    },
    button: {
        padding: 15,
        borderRadius: 8,
        marginVertical: 8,
    },
    text: {
        color: '#fff',
        textAlign: 'center',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
