import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { useMutation, useQuery } from 'convex/react';
import { Link, router, Stack } from 'expo-router';
import { MoonStarIcon, StarIcon, SunIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { Alert, Pressable, ScrollView, View } from 'react-native';
import { api } from '@/convex/_generated/api';
import { Checkbox } from '@/components/ui/checkbox';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label, Option } from '@rn-primitives/select';

const SCREEN_OPTIONS = {
  title: 'ToDo Glorified Version',
  headerRight: () => <ThemeToggle />,
};

export default function Screen() {
 
  // const [cards, setCards] = React.useState([]);



  const getCards = useQuery(api.cards.get);

  function handleCards() {}



  const completeTodo = useMutation(api.checkTodo.checkTodo);
  const [cardTitle, setCardTitle] = React.useState('');

  const addCard = useMutation(api.addCard.addCard);

  function handleCardSubmission() {
    if (!cardTitle.trim() && !colorValue.value.trim()) {
      Alert.alert('Field cannot be empty');
      return;
    }
    addCard({ title: cardTitle, color: colorValue.value });
    setColorValue({ label: 'grey', value: '#d3d3d3' });
  }

  type colors = { label: string; value: string };

  const colors: colors[] = [
    { label: 'red', value: '#8D1A39' },
    { label: 'blue', value: '#008080' },
    { label: 'green', value: '#38624C' },
    { label: 'yellow', value: '#EBF045' },
  ];

  const [colorValue, setColorValue] = React.useState<colors>({ label: 'grey', value: '#d3d3d3' });

  function handleColor(color: Option) {
    if (color && color.value.trim()) {
      setColorValue(color);
    } else {
      Alert.alert('Field Cannot Be Empty!');
    }
  }

  // look into nested routes. Like nested tab routes.
  return (
    <>
      <Stack.Screen options={SCREEN_OPTIONS} />
      <SafeAreaView className="flex-1 items-center justify-center p-4">
        <ScrollView showsVerticalScrollIndicator={false} className="min-h-dvh w-full flex-1">
          {getCards?.map((el) => (
            <Pressable
              key={el._id}
              style={{ backgroundColor: el.color }}
              className={`flex h-28 w-full mb-5 items-center justify-center rounded-md`} onPress={()=>router.push(`/cards/${el._id}`)}>
              <Text className="text-2xl font-semibold">{el.title}</Text>
            </Pressable>
          ))}
        </ScrollView>
        {/* <Button onPress={() => router.push('./allTasks')}>
          <Text>Push</Text>
        </Button> */}
        <Dialog>
          <DialogTrigger asChild>
            <Button className='mt-5'>
              <Text>Add todo-list card</Text>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader className="gap-y-2">
              <DialogTitle>Enter card title</DialogTitle>
              <DialogDescription>
                <View className="w-full gap-y-5">
                  <Input value={cardTitle} onChangeText={(text) => setCardTitle(text)} />
                  <Select
                    value={colorValue}
                    onValueChange={(value) => {
                      handleColor(value);
                    }}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select A Colour" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Pick A Colour</SelectLabel>
                        {colors.map((el) => (
                          <SelectItem key={el.label} label={el.label} value={el.value}>
                            {el.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  <Button onPress={handleCardSubmission}>
                    <Text>Add</Text>
                  </Button>
                </View>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
        {/* <Text>Tasks</Text>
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
            dbTasks.slice(0, 4).map((el) => (
              <View className="mb-5 flex flex-row items-center gap-2" key={el._id}>
                <Checkbox
                  checked={el.isCompleted}
                  onCheckedChange={() =>
                    completeTodo({ _id: el._id, isCompleted: !el.isCompleted })
                  }
                />
                <Text className={el.isCompleted ? 'text-gray-400 line-through' : ''}>
                  {el.tasks}
                </Text>
              </View>
            ))
          ) : (
            <Text> "No Tasks" </Text>
          )}
          {dbTasks ? (
            dbTasks.length > 4 ? (
              <Link href="/allTasks" className="mt-2 font-semibold">
                View More
              </Link>
            ) : null
          ) : null}
        </ScrollView> */}
      </SafeAreaView>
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
