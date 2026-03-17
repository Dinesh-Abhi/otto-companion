import React from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  SafeAreaView,
  StatusBar
} from 'react-native';
import Animated, { 
  FadeInDown, 
  FadeInRight,
  Layout
} from 'react-native-reanimated';
import { ChevronRight, LayoutGrid, Sparkles } from 'lucide-react-native';
import projectsData from '../../assets/data/projects.json';

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

const ProjectListScreen = ({ navigation }: any) => {
  const renderItem = ({ item, index }: { item: any, index: number }) => (
    <AnimatedTouchableOpacity 
      entering={FadeInDown.delay(index * 100).springify()}
      layout={Layout.springify()}
      className="bg-white rounded-3xl mb-4 p-5 flex-row items-center border border-slate-100 shadow-sm shadow-slate-200"
      onPress={() => navigation.navigate('ProjectDetails', { project: item })}
      activeOpacity={0.7}
    >
      <View className="w-14 h-14 rounded-2xl bg-blue-50 items-center justify-center mr-4">
        <Text className="text-xl font-bold text-blue-600">{item.id.charAt(0)}</Text>
      </View>
      <View className="flex-1">
        <Text className="text-lg font-semibold text-slate-800">{item.name}</Text>
        <Text className="text-sm text-slate-400 mt-1">ID: {item.id} • Active</Text>
      </View>
      <View className="bg-slate-50 p-2 rounded-full">
        <ChevronRight size={18} color="#94a3b8" />
      </View>
    </AnimatedTouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <StatusBar barStyle="dark-content" />
      
      <Animated.View 
        entering={FadeInRight.duration(600)}
        className="px-6 py-8 flex-row items-center justify-between"
      >
        <View className="flex-row items-center gap-3">
          <View className="bg-blue-600 p-2 rounded-xl">
             <LayoutGrid size={24} color="white" />
          </View>
          <View>
            <Text className="text-3xl font-extrabold text-slate-900 tracking-tight">Otto</Text>
            <Text className="text-xs font-medium text-blue-600 uppercase tracking-widest">Companion App</Text>
          </View>
        </View>
        <TouchableOpacity className="bg-white p-3 rounded-full shadow-sm border border-slate-100">
          <Sparkles size={20} color="#3b82f6" />
        </TouchableOpacity>
      </Animated.View>

      <FlatList
        data={projectsData}
        renderItem={({ item, index }) => renderItem({ item, index })}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <Text className="text-slate-500 font-medium mb-6 px-1">Available Projects</Text>
        )}
      />
    </SafeAreaView>
  );
};

export default ProjectListScreen;
