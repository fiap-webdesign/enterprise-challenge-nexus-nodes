import { TouchableOpacity, Text } from "react-native";
import{styles} from "./styles"

export function Button (){
    return(
        <TouchableOpacity activeOpacity={0.7} style={styles.Button}>
            <Text style={styles.TestoB}>COMEÇAR</Text>
        </TouchableOpacity>
    )

}

