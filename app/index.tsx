import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { useMutation, useQuery } from 'convex/react';
import { Link, Stack } from 'expo-router';
import { MoonStarIcon, StarIcon, SunIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { Alert, Image, type ImageStyle, ScrollView, ScrollViewBase, View } from 'react-native';
import { api } from '@/convex/_generated/api';
import { Checkbox } from '@/components/ui/checkbox';

const LOGO = {
  light: require('@/assets/images/react-native-reusables-light.png'),
  dark: require('@/assets/images/react-native-reusables-dark.png'),
};

const SCREEN_OPTIONS = {
  title: 'ToDo Glorified Version',
  headerTransparent: true,
  headerRight: () => <ThemeToggle />,
};

const IMAGE_STYLE: ImageStyle = {
  height: 76,
  width: 76,
};

export default function Screen() {
  const { colorScheme } = useColorScheme();
  const [taskInput, setTaskInput] = React.useState<string>('');
  // const [tasks, setTasks] = React.useState<string[]>([]);

  const todoMutation = useMutation(api.addTodo.addTodo);
  const dbTasks = useQuery(api.tasks.get);

  function submitTask() {
    if (!taskInput.trim()) {
      Alert.alert('Task Cannot be empty');
      return;
    }

    // setTasks((prev) => [...prev, taskInput]);
    setTaskInput('');
    const newTodo = todoMutation({ task: taskInput });
    console.log(newTodo);
  }

  // type task = {
  //   _id: string;
  //   _creationTime: number;
  //   tasks: string;
  //   isCompleted: boolean;
  // }[];
  
  return (
    <>
      <Stack.Screen options={SCREEN_OPTIONS} />
      <View className="flex-1 items-center justify-center gap-8 p-4">
        <Text>Tasks</Text>
        <Input
          defaultValue={taskInput}
          onChangeText={(text) => setTaskInput(text)}
          keyboardType="default"
          placeholder="Task"
        />
        <Button onPress={submitTask}>
          <Text>Add todo</Text>
        </Button>
        <ScrollView>
          {dbTasks ? (
            dbTasks.map((el, idx) => (
              <View key={idx}>
                <Text>{el.tasks}</Text>
              </View>
            ))
          ) : (
            <Text> "No Tasks" </Text>
          )}
        </ScrollView>
        {/* <Image source={LOGO[colorScheme ?? 'light']} style={IMAGE_STYLE} resizeMode="contain" />
        <View className="gap-2 p-4">
          <Text className="ios:text-foreground font-mono text-sm text-muted-foreground">
            1. Edit <Text variant="code">app/index.tsx</Text> to get started.
          </Text>
          <Text className="ios:text-foreground font-mono text-sm text-muted-foreground">
            2. Save to see your changes instantly.
          </Text>
        </View>
        <View className="flex-row gap-2">
          <Link href="https://reactnativereusables.com" asChild>
            <Button>
              <Text>Browse the Docs</Text>
            </Button>
          </Link>
          <Link href="https://github.com/founded-labs/react-native-reusables" asChild>
            <Button variant="ghost">
              <Text>Star the Repo</Text>
              <Icon as={StarIcon} />
            </Button>
          </Link>
        </View> */}
      </View>
    </>
  );
}

const THEME_ICONS = {
  light: SunIcon,
  dark: MoonStarIcon,
};

function ThemeToggle() {
  const { colorScheme, toggleColorScheme } = useColorScheme();

  return (
    <Button
      onPressIn={toggleColorScheme}
      size="icon"
      variant="ghost"
      className="ios:size-9 rounded-full web:mx-4">
      <Icon as={THEME_ICONS[colorScheme ?? 'light']} className="size-5" />
    </Button>
  );
}
