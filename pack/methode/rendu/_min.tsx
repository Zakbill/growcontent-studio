import { Composition, registerRoot } from "remotion";
const C = () => null;
registerRoot(() => <Composition id="Montage" component={C} fps={30} width={100} height={100} durationInFrames={1} />);
