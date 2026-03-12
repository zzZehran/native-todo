import { Alert, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useMutation, useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollView } from 'react-native-reanimated/lib/typescript/Animated';
import React from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Id } from '@/convex/_generated/dataModel';

export default function Page() {
  const { id } = useLocalSearchParams();
  const todoMutation = useMutation(api.tasks.post);
  const [taskInput, setTaskInput] = React.useState<string>('');
  function submitTask() {
    if (!taskInput.trim()) {
      Alert.alert('Task Cannot be empty');
      return;
    }

    setTaskInput('');
    todoMutation({ task: taskInput, card_id: id as Id<'cards'> });
  }
  const dbTasks = useQuery(api.tasks.get,{
    card_id: id as Id<"cards">
  });
  console.log(dbTasks)
  return (
    <>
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
      {/* <ScrollView>
        {dbTasks ? (
          dbTasks.slice(0, 4).map((el) => (
            <View className="mb-5 flex flex-row items-center gap-2" key={el._id}>
              <Checkbox
                checked={el.isCompleted}
                onCheckedChange={() => completeTodo({ _id: el._id, isCompleted: !el.isCompleted })}
              />
              <Text className={el.isCompleted ? 'text-gray-400 line-through' : ''}>{el.tasks}</Text>
            </View>
          ))
        ) : (
          <Text> "No Tasks" </Text>
        )}
      </ScrollView> */}
    </>
  );

  //   return <Text>Post {id}</Text>;
}
