use serde::Deserialize;
use tauri::{Manager, WebviewUrl, WebviewWindowBuilder};

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct Thought {
    id: String,
    text: String,
    x: f64,
    y: f64,
}

#[tauri::command]
fn bubble_ready(id: String) {
    println!("bubble ready: {id}");
}

#[tauri::command]
fn open_bubble(app: tauri::AppHandle, thought: Thought) -> Result<(), String> {
    let label = format!("bubble-{}", thought.id);

    if let Some(window) = app.get_webview_window(&label) {
        window.set_focus().map_err(|error| error.to_string())?;
        return Ok(());
    }

    let url = format!("bubble.html?id={}", thought.id);

    WebviewWindowBuilder::new(&app, label, WebviewUrl::App(url.into()))
        .title(format!("Thought: {}", thought.text))
        .inner_size(280.0, 180.0)
        .position(thought.x, thought.y)
        .resizable(false)
        .decorations(false)
        .transparent(true)
        .always_on_top(true)
        .skip_taskbar(true)
        .build()
        .map_err(|error| error.to_string())?;

    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![bubble_ready, open_bubble])
        .run(tauri::generate_context!())
        .expect("error while running Bubblee");
}
