import "@/global.css"
import { Link } from "expo-router";
import { useState } from "react";
import { Text, View , Image, ScrollView} from "react-native";
import dayjs from "dayjs";
import { styled } from "nativewind";
import  images from "@/constants/images";
import { HOME_USER , HOME_BALANCE, UPCOMING_SUBSCRIPTIONS, HOME_SUBSCRIPTIONS} from "@/constants/data";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { icons } from "@/constants/icons";
import { formatCurrency } from "@/constants/lib/utils";
import ListHeading from "@/components/ListHeading";
import UpcomingSubscriptionCard from "@/components/UpcomingSubscriptionCard";
import SubscriptionCard from "@/components/SubscriptionCard";
import { FlatList } from "react-native";
const SafeAreaView = styled(RNSafeAreaView);


export default function App() {
  const [expandedSubscriptionId, setExpandedSubscriptionsId] = useState<string | null>(null);


  return (
    <SafeAreaView className ="
    flex-1 bg-background p-5">
      <ScrollView showsVerticalScrollIndicator={false}>

     <View className="home-header" >
        <View className="home-user">
          <Image  source={images.avatar} className="home-avatar" />
          <Text className="home-user-name">{HOME_USER.name}</Text>
        </View>

        <Image source={icons.add} className="home-add-icon" />

     </View>

        <View className="home-balance-card">
          <Text className="home-balance-label">Balance</Text>

          <View className="home-balance-row">
            <Text className="home-balance-amount">
              {formatCurrency(HOME_BALANCE.amount)}
            </Text>
            <Text className="home-balance-date">
              {dayjs(HOME_BALANCE.nextRenewalDate).format("MMM DD")}
            </Text>
          </View>
        </View>

        <View>
          <ListHeading title="upcoming" />
          <FlatList 
               data={UPCOMING_SUBSCRIPTIONS}
               renderItem={({item}) => <UpcomingSubscriptionCard {...item} />}
               keyExtractor={(item) => item.id}
               horizontal
               showsHorizontalScrollIndicator={false}
               ListEmptyComponent={<Text className="home-empty-state">No upcoming subscriptions</Text>}
               />
        </View>

        <View>
          <ListHeading title="All subscriptions" />
          <FlatList 
            data={HOME_SUBSCRIPTIONS}
            keyExtractor={(item) => item.id}
            renderItem={({item}) => (
              <SubscriptionCard 
                {...item} 
                expanded={expandedSubscriptionId === item.id}
                onPress={() => setExpandedSubscriptionsId((currentId) => (currentId === item.id ? null : item.id))}
              />
            )}
            extraData={expandedSubscriptionId}
            ItemSeparatorComponent={() => <View className="h-4" />}
            scrollEnabled={false}
            ListEmptyComponent={<Text className="home-empty-state">No subscriptions yet</Text>}
            contentContainerClassName="pb-30"
          />
        </View>

         {/* <View>
          <ListHeading title="All subscriptions" />

          <FlatList 
            data={HOME_SUBSCRIPTIONS}
            keyExtractor={(item) => item.id}
            renderItem={({item}) => (
              <SubscriptionCard 
              {...item} 
              expanded ={expandedSubscriptionId === item.id}
              onPress={() => setExpandedSubscriptionsId((currentId) => (currentId === item.id ? null : item.id))}
              />
            )}
            extraData={expandedSubscriptionId}
            ItemSeparatorComponent={() => <View className="h-4" />}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
            ListEmptyComponent={<Text className="home-empty-state">No subscriptions yet</Text>}
          /> */}
          {/* <SubscriptionCard  
            {...HOME_SUBSCRIPTIONS[0]}
            expanded={expandedSubscriptionId === HOME_SUBSCRIPTIONS[0].id}
            onPress={() => setExpandedSubscriptionsId((currentId) => (currentId === HOME_SUBSCRIPTIONS[0].id ? null : HOME_SUBSCRIPTIONS[0].id))}
          /> */}
        {/* </View> */}
    
     </ScrollView>
    </SafeAreaView>
  );
}