import "@/global.css"
import { Link } from "expo-router";
import { Text, View } from "react-native";
import { styled } from "nativewind";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView);


export default function App() {
  return (
    <RNSafeAreaView className ="
    flex-1 bg-background p-5">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind!
      </Text>
      <Link  href='/onboarding' className="='mt-4 mb-4 rounded bg-primary text-white p-4" >Go to Onboaridng</Link>
      <Link  href='/(auth)/sign_in' className="='mt-4 mb-4 rounded bg-primary
       text-white p-4" >Go to Sign In</Link>
      <Link  href='/(auth)/sign_up' className="='mt-4 mb-4 rounded bg-primary 
      text-white p-4" >Go to Sign Up</Link>

      <Link href="/subscriptions/spotify">Spotify Subscriptions</Link>
      <Link
        href={{
          pathname:'/subscriptions/[id]',
          params: { id: "claude"}
        }}
      >
        Claude Max subscription
      </Link>
    </RNSafeAreaView>
  );
}