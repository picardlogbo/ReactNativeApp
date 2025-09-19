
import { View } from 'react-native';
import PostList from '../../components/postList';
import { FlatList } from 'react-native';
import posts from '../../../assets/data/posts.json';
export default function HomeScreen() {
  return (
    <>
      <FlatList
        data={posts}
        renderItem={({ item }) => <PostList post={item} />}
        keyExtractor={(item) => item.id}
      />
    </>
  );
}

