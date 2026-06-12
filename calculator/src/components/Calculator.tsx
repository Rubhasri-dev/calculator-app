// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
// } from "react-native";

// export default function Calculator() {
//   const [num1, setNum1] = useState("");
//   const [num2, setNum2] = useState("");
//   const [result, setResult] = useState<number | string>("");

//   const add = () => {
//     setResult(Number(num1) + Number(num2));
//   };

//   const subtract = () => {
//     setResult(Number(num1) - Number(num2));
//   };

//   const multiply = () => {
//     setResult(Number(num1) * Number(num2));
//   };

//   const divide = () => {
//     if (Number(num2) === 0) {
//       setResult("Cannot divide by zero");
//       return;
//     }
//     setResult(Number(num1) / Number(num2));
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Simple Calculator</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="Enter First Number"
//         keyboardType="numeric"
//         value={num1}
//         onChangeText={setNum1}
//       />

//       <TextInput
//         style={styles.input}
//         placeholder="Enter Second Number"
//         keyboardType="numeric"
//         value={num2}
//         onChangeText={setNum2}
//       />

//       <View style={styles.buttonRow}>
//         <TouchableOpacity style={styles.button} onPress={add}>
//           <Text style={styles.buttonText}>+</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.button} onPress={subtract}>
//           <Text style={styles.buttonText}>-</Text>
//         </TouchableOpacity>
//       </View>

//       <View style={styles.buttonRow}>
//         <TouchableOpacity style={styles.button} onPress={multiply}>
//           <Text style={styles.buttonText}>×</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.button} onPress={divide}>
//           <Text style={styles.buttonText}>÷</Text>
//         </TouchableOpacity>
//       </View>

//       <Text style={styles.result}>Result: {result}</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     padding: 20,
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: "bold",
//     textAlign: "center",
//     marginBottom: 20,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     padding: 12,
//     marginBottom: 15,
//     borderRadius: 8,
//   },
//   buttonRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 15,
//   },
//   button: {
//     backgroundColor: "#007AFF",
//     width: "48%",
//     padding: 15,
//     borderRadius: 8,
//   },
//   buttonText: {
//     color: "#fff",
//     textAlign: "center",
//     fontSize: 22,
//     fontWeight: "bold",
//   },
//   result: {
//     marginTop: 20,
//     fontSize: 24,
//     textAlign: "center",
//     fontWeight: "bold",
//   },
// });


import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState<number | string>(0);

  const add = () => {
    setResult(Number(num1) + Number(num2));
  };

  const subtract = () => {
    setResult(Number(num1) - Number(num2));
  };

  const multiply = () => {
    setResult(Number(num1) * Number(num2));
  };

  const divide = () => {
    if (Number(num2) === 0) {
      setResult("Cannot divide by zero");
      return;
    }
    setResult(Number(num1) / Number(num2));
  };

  return (
    <View style={styles.container}>
      <View style={styles.calculator}>

        <Text style={styles.title}>Simple Calculator</Text>

        <View style={styles.resultBox}>
          <Text style={styles.resultText}>{result}</Text>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Enter First Number"
          keyboardType="numeric"
          value={num1}
          onChangeText={setNum1}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter Second Number"
          keyboardType="numeric"
          value={num2}
          onChangeText={setNum2}
        />

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.addBtn]}
            onPress={add}
          >
            <Text style={styles.buttonText}>+</Text>
          </TouchableOpacity>
          

          <TouchableOpacity
            style={[styles.button, styles.subBtn]}
            onPress={subtract}
          >
            <Text style={styles.buttonText}>−</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.mulBtn]}
            onPress={multiply}
          >
            <Text style={styles.buttonText}>×</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.divBtn]}
            onPress={divide}
          >
            <Text style={styles.buttonText}>÷</Text>
          </TouchableOpacity>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  calculator: {
    width: 350,
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 20,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  resultBox: {
    backgroundColor: "#222",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },

  resultText: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "right",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    fontSize: 18,
    marginBottom: 15,
    backgroundColor: "#fff",
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  button: {
    width: "48%",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  addBtn: {
    backgroundColor: "#4CAF50",
  },

  subBtn: {
    backgroundColor: "#FF9800",
  },

  mulBtn: {
    backgroundColor: "#2196F3",
  },

  divBtn: {
    backgroundColor: "#F44336",
  },

  buttonText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
});