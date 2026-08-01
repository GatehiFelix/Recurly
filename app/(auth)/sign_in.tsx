import { View, Text } from 'react-native'
import { Link } from 'expo-router'

const sign_in = () => {
  return (
    <View>
      <Text>SignIn</Text>
      <Link href="/(auth)/sign-in">Create account</Link>
    </View>
  )
}

export default sign_in