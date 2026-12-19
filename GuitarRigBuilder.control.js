// Guitar Rig Builder: adds ready-made guitar tracks to the open project.
// Add it once in Settings > Controllers (vendor "Personal"), then press
// "Build guitar tracks" in its settings, or in the controller panel.

loadAPI(18);

host.defineController("Personal", "Guitar Rig Builder", "1.0",
    "b4ca8795-6c69-4917-a161-96d9dbeb7745", "Personal");
host.defineMidiPorts(0, 0);

var GUITARIX = { vst3: "ABCDEF019182FAEB4D616E754C736166" };
var RATATOUILLE = { clap: "com.brummer10.Ratatouille" };
var SPINDLE = { clap: "personal.spindle" };
var HALL = { clap: "michaelwillis.dragonfly.hall" };
var PLATE = { clap: "michaelwillis.dragonfly.plate" };
var ROOM = { clap: "michaelwillis.dragonfly.room" };
var SURGE_FX = { clap: "org.surge-synth-team.surge-xt-fx" };

// Each track: name and its chain, first device first.
var RIGS = [
    { name: "Clean (Guitarix)", chain: [GUITARIX, SPINDLE, PLATE] },
    { name: "Amp Capture (Ratatouille)", chain: [RATATOUILLE, SPINDLE, ROOM] },
    { name: "Ambient Sky", chain: [GUITARIX, SPINDLE, HALL, SURGE_FX] }
];

var STEP_MS = 400; // give Bitwig time to finish each step
var trackBank;
var app;
var busy = false;

function init() {
    app = host.createApplication();
    trackBank = host.createMainTrackBank(128, 0, 0);
    trackBank.channelCount().markInterested();
    for (var i = 0; i < 128; i++) {
        trackBank.getItemAt(i).exists().markInterested();
    }

    var build = function () {
        if (busy) return;
        busy = true;
        host.showPopupNotification("Building guitar tracks…");
        buildRig(0);
    };
    host.getPreferences().getSignalSetting("Build guitar tracks", "Guitar Rig Builder", "Build").addSignalObserver(build);
    host.getDocumentState().getSignalSetting("Build guitar tracks", "Guitar Rig Builder", "Build").addSignalObserver(build);
    println("Guitar Rig Builder ready");
}

function buildRig(r) {
    if (r >= RIGS.length) {
        busy = false;
        host.showPopupNotification("Guitar tracks ready");
        return;
    }
    var index = trackBank.channelCount().get();
    app.createAudioTrack(index);
    host.scheduleTask(function () {
        var track = trackBank.getItemAt(index);
        track.name().set(RIGS[r].name);
        insertDevice(track, RIGS[r].chain, 0, function () { buildRig(r + 1); });
    }, STEP_MS);
}

function insertDevice(track, chain, d, done) {
    if (d >= chain.length) {
        done();
        return;
    }
    var point = track.endOfDeviceChainInsertionPoint();
    var dev = chain[d];
    if (dev.clap) point.insertCLAPDevice(dev.clap);
    else if (dev.vst3) point.insertVST3Device(dev.vst3);
    host.scheduleTask(function () { insertDevice(track, chain, d + 1, done); }, STEP_MS);
}

function exit() {}
