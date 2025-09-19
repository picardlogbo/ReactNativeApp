import { View, Text, Image, StyleSheet } from 'react-native';
import { formatDistanceToNowStrict } from 'date-fns';
import posts from '../../assets/data/posts.json';
import MaterialCommunityIcons from '@expo/vector-icons/build/MaterialCommunityIcons';
import { Post } from '../types/type';

export type PostListProps = {
    post: Post;
};
export default function PostList({ post }: PostListProps) {
    return (
         <View style={{flex: 1, backgroundColor: 'white', paddingHorizontal: 10, paddingVertical: 10}}>
        {/* Header */}
        <View style={{flexDirection: 'row', alignItems: 'center', padding: 10, gap: 10}}>
            <Image source={{uri: post.group.image}} style={styles.image} />
            <Text style={{fontWeight: 'bold'}}>{post.group.name}</Text>
            <Text style={{color: 'gray'}}>{formatDistanceToNowStrict(new Date(post.created_at))} ago</Text>
            <View>
                <Text style={styles.joinButtonTest}>Join</Text>
            </View>
        </View>

        {/* Post */}
        <View >
            <Text style={styles.postTitle}>{post.title}</Text>
            {post.image && (
            <Image source={{uri: post.image}} style={{width: '100%', aspectRatio: 16/9, marginVertical: 10, borderRadius: 10}} />
            )}

            {!post.image && post.description && (
            <Text style={styles.postDescription} numberOfLines={3}>{post.description}</Text>
            )}
        </View>

        {/* Footer */}
       <View style={{ flexDirection: 'row' }}>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={[{ flexDirection: 'row' }, styles.iconBox]}>
              <MaterialCommunityIcons name="arrow-up-bold-outline" size={19} color="black" />
              <Text style={{ fontWeight: '500', marginLeft: 5, alignSelf: 'center' }}>{post.upvotes}</Text>
              <View style={{ width: 1, backgroundColor: '#D4D4D4', height: 14, marginHorizontal: 7, alignSelf: 'center' }} />
              <MaterialCommunityIcons name="arrow-down-bold-outline" size={19} color="black" />
            </View>
            <View style={[{ flexDirection: 'row' }, styles.iconBox]}>
              <MaterialCommunityIcons name="comment-outline" size={19} color="black" />
              <Text style={{ fontWeight: '500', marginLeft: 5, alignSelf: 'center' }}>{post.nr_of_comments}</Text>
            </View>
          </View>
          <View style={{ marginLeft: 'auto', flexDirection: 'row', gap: 10 }}>
            <MaterialCommunityIcons name="trophy-outline" size={19} color="black" style={styles.iconBox} />
            <MaterialCommunityIcons name="share-outline" size={19} color="black" style={styles.iconBox} />
          </View>
        </View>
    </View>
    );
}

const styles = StyleSheet.create({
    joinButtonTest: {
        backgroundColor: '#1b50e2a7',
        color: 'white',
        padding: 5,
        borderRadius: 5,
        fontWeight: 'bold'
    },
    image: {
        width: 20,
        height: 20,
        borderRadius: 10
    },
    postTitle: {
        fontWeight: 'bold',
        fontSize: 16,
        marginBottom: 5,
        textTransform: 'capitalize',
        letterSpacing: 0.5
    },
    postDescription: {
        lineHeight: 20,
        color: '#333'
    },
    iconBox: {
    borderWidth: 0.5,
    borderColor: '#D4D4D4',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20
  },
});