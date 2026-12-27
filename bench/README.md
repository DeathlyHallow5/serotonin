# Speech recognition benchmark

24 interview phrases in Russian, Polish and English with web security terms. It shows how many words the recognition gets wrong and how many terms it spells right, before and after the vocabulary step of the app.

```
powershell -ExecutionPolicy Bypass -File bench/speak.ps1
npm run bench:asr
```

The first command reads the phrases with the voices installed in Windows. They speak clearly and without noise, so the numbers are better than in a real call, and foreign terms are read the way the voice can. Use them to compare two versions, not as a promise. For numbers closer to life, record the phrases yourself (16 kHz, mono, 16-bit WAV) and put them into `bench/recordings/<id>.wav`; they replace the synthetic ones and stay on your computer.

`npm run bench:asr` uses the engine and the model of the installed app. `BENCH_MODEL`, `BENCH_BACKEND` and `BENCH_ASR` choose others, `BENCH_SAVE=1` saves the result to `bench/baseline.json`, which later runs are compared with.
