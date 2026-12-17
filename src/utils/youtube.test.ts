import assert from 'node:assert/strict';
import test from 'node:test';
import { getLocalVideoSrc, getYouTubeId } from './youtube';

test('local demo videos are accepted only under /projects/videos', () => {
  assert.equal(getLocalVideoSrc('/projects/videos/paykavach-trailer.mp4'), '/projects/videos/paykavach-trailer.mp4');
  assert.equal(getLocalVideoSrc('https://evil.example/x.mp4'), null);
  assert.equal(getLocalVideoSrc('/projects/videos/../secret.mp4'), null);
  assert.equal(getLocalVideoSrc(undefined), null);
});

test('local video paths are not mistaken for YouTube IDs', () => {
  assert.equal(getYouTubeId('/projects/videos/sentinel-demo.mp4'), null);
  assert.equal(getYouTubeId('https://youtu.be/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
});
