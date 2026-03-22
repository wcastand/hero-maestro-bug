import { Button, Menu } from "heroui-native";
import { Text, View } from "react-native";

export default function Index() {
	return (
		<View className="flex-1 justify-center items-center bg-background">
			<Text>Edit src/app/index.tsx to edit this screen.</Text>
			<Button onPress={() => console.log("Pressed!")}>Get Started</Button>
			<Menu presentation="bottom-sheet">
				<Menu.Trigger>
					<Text>...</Text>
				</Menu.Trigger>
				<Menu.Portal>
					<Menu.Overlay />
					<Menu.Content presentation="bottom-sheet">
						<Menu.Item>
							<Menu.ItemTitle>Option A</Menu.ItemTitle>
						</Menu.Item>
						<Menu.Item>
							<Menu.ItemTitle>Option B</Menu.ItemTitle>
						</Menu.Item>
					</Menu.Content>
				</Menu.Portal>
			</Menu>
		</View>
	);
}
