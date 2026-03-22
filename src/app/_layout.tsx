import "../../global.css"; // <-- file from previous step

import { Stack } from "expo-router";
import {
	type HeroUINativeConfig,
	HeroUINativeProvider,
	PortalHost,
} from "heroui-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const config: HeroUINativeConfig = {
	textProps: {
		minimumFontScale: 0.5,
		maxFontSizeMultiplier: 1.5,
	},
};

export default function RootLayout() {
	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<HeroUINativeProvider config={config}>
				<Stack />
			</HeroUINativeProvider>
		</GestureHandlerRootView>
	);
}
