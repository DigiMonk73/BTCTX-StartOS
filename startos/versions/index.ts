import { VersionGraph } from '@start9labs/start-sdk'
import { current } from './current'
import { v_2_0_3_0 } from './v2.0.3_0'
import { v_1_2_9_0 } from './v1.2.9_0'
import { v_1_2_8_0 } from './v1.2.8_0'
import { v_1_2_4_1 } from './v1.2.4_1'
import { v_1_2_0_0 } from './v1.2.0_0'
import { v_0_8_0_0 } from './v0.8.0_0'
import { v_0_9_0_0 } from './v0.9.0_0'

/**
 * Only versions whose migration does real work are declared; any older
 * installed version (0.3.x through 2.0.3:0) reaches `current` through them.
 */
export const versionGraph = VersionGraph.of({
  current,
  other: [
    v_2_0_3_0,
    v_1_2_9_0,
    v_1_2_8_0,
    v_1_2_4_1,
    v_1_2_0_0,
    v_0_9_0_0,
    v_0_8_0_0,
  ],
})
