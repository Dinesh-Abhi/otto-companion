import React from 'react';
import { 
  View, 
  Text, 
  SafeAreaView, 
  TouchableOpacity, 
  ScrollView,
  StatusBar
} from 'react-native';
import Animated, { 
  FadeIn, 
  FadeInDown, 
  FadeInUp 
} from 'react-native-reanimated';
import { ChevronLeft, FileText, Info, ArrowRight, Share2 } from 'lucide-react-native';

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

const ProjectDetailsScreen = ({ route, navigation }: any) => {
  const { project } = route.params;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />
      
      {/* Custom Header */}
      <Animated.View 
        entering={FadeIn.duration(400)}
        className="flex-row items-center justify-between px-6 py-4 border-b border-slate-50"
      >
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          className="p-2 rounded-2xl bg-slate-50 border border-slate-100"
        >
          <ChevronLeft size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-slate-900">Details</Text>
        <TouchableOpacity className="p-2 rounded-2xl bg-slate-50 border border-slate-100">
          <Share2 size={20} color="#1e293b" />
        </TouchableOpacity>
      </Animated.View>

      <ScrollView 
        contentContainerStyle={{ padding: 24 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Project Info Card */}
        <Animated.View 
          entering={FadeInUp.delay(200).springify()}
          className="bg-blue-600 rounded-[40px] p-8 mb-10 shadow-xl shadow-blue-200"
        >
          <View className="bg-white/20 self-start px-4 py-1 rounded-full mb-6">
            <Text className="text-white font-bold text-xs tracking-widest">{project.id}</Text>
          </View>
          <Text className="text-3xl font-bold text-white leading-tight mb-4">{project.name}</Text>
          <View className="h-[1px] bg-white/20 w-full mb-6" />
          <View className="flex-row items-start gap-3">
             <Info size={18} color="rgba(255,255,255,0.7)" />
             <Text className="text-blue-50 text-base leading-6 opacity-90">{project.description}</Text>
          </View>
        </Animated.View>

        {/* Forms Section */}
        <Animated.View entering={FadeInDown.delay(400).duration(600)}>
          <View className="flex-row items-center justify-between mb-6 px-1">
            <View>
              <Text className="text-xl font-bold text-slate-900">Project Forms</Text>
              <Text className="text-sm text-slate-400 mt-1">Required documentation</Text>
            </View>
            <View className="bg-blue-50 px-3 py-1 rounded-full">
              <Text className="text-blue-600 text-xs font-bold">{project.forms.length} Total</Text>
            </View>
          </View>

          {project.forms.map((form: any, index: number) => (
            <AnimatedTouchableOpacity 
              key={form.id} 
              entering={FadeInDown.delay(500 + (index * 100)).springify()}
              className="flex-row items-center bg-white p-5 rounded-3xl mb-4 border border-slate-100 shadow-sm shadow-slate-100"
              activeOpacity={0.7}
            >
              <View className="w-12 h-12 rounded-2xl bg-slate-50 items-center justify-center mr-4">
                <FileText size={22} color="#3b82f6" />
              </View>
              <View className="flex-1">
                <Text className="text-base font-semibold text-slate-800">{form.title}</Text>
                <Text className="text-xs text-slate-400 mt-1 uppercase font-medium">{form.id}</Text>
              </View>
              <ArrowRight size={18} color="#cbd5e1" />
            </AnimatedTouchableOpacity>
          ))}
        </Animated.View>
        
        <View className="mt-10 items-center">
          <Text className="text-slate-300 text-sm font-medium italic">
            End of project documentation
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProjectDetailsScreen;
