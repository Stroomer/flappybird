// main.ts
import * as ex from 'excalibur';
import { Bird } from './Bird';
import { Ground } from './Ground';
import { Pipe } from './Pipe';
import { Level } from './Level';
import { Resources } from './Resources';

const game = new ex.Engine({
  width: 400,
  height: 500,
  backgroundColor: ex.Color.fromHex('#54C0CA'),
  pixelArt: true,
  pixelRatio: 2,
  displayMode: ex.DisplayMode.FitScreen,
  scenes: { Level: Level },
});

const loader = new ex.Loader(Object.values(Resources));
game.start(loader).then(() => {
  game.goToScene('Level');
});
