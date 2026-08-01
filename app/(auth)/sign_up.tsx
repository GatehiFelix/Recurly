import { View, Text } from 'react-native'
import { Link } from 'expo-router'

const sign_in = () => {
  return (
    <View>
      <Text>SignUp</Text>
      <Link href="/(auth)/sign-up">Sign in</Link>
    </View>
  )
}

export default sign_in