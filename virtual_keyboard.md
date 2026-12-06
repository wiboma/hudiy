# Virtual Keyboard Configuration

## Table of Contents

- [Introduction](#introduction)
- [Root object](#root-object)
- [Language object](#language-object)
- [Key object](#key-object)

## Introduction

This document describes the configuration of the built-in on-screen keyboard.

The keyboard configuration file is stored at `$HOME/.hudiy/share/config/keyboard.json`.

The configuration is stored in JSON format.

The configuration can be reloaded at runtime using the `reload_keyboard` action.

If `keyboard.json` does not exist, is empty, or contains no valid languages, the keyboard is disabled.

The keyboard can be controlled using both touch input and supported keystrokes (see [README.md - Interface](README.md#interface)).

## Root object

- `defaultLanguage`:  
    Identifier (`id`) of the default language.  
    If the specified `id` is not found in `languages`, the first available language is used.

- `languages`:  
    Array of language objects. Each entry defines one keyboard language and its layers.

## Language object

- `id`:  
    Unique identifier of the language (e.g., `"en"`, `"pl"`).

- `fontFamily`:  
    Font family used to render characters for the language.

    *Note: If you use a custom font, please ensure that it is added to `appearance.fonts` (see [Main Configuration - Appearance](main_configuration.md#appearance)).*

- `layers`:  
    Describes the keyboard layers. Each layer contains an array of rows. Each row is an array of key objects.

    Supported layer names:
    - `"lower"` - lowercase layer
    - `"upper"` - uppercase layer
    - `"symbols"` - numbers and symbols layer
    - `"numeric"` - numeric layer

    It is also possible to define custom layer names and switch to them using a key with `"type": "LAYER"` and `"target"` set to that layer name.

## Key object

- `label`:  
    Text displayed on the key.

- `icon`:  
    Icon name displayed instead of `label` if set.

- `iconFontFamily`:  
    Font family used for `icon`.

- `text`:  
    Text committed to the input field when the key is pressed.

- `type`:  
    Type of the key.

    Possible values:
    - `"TEXT"` - commits the `text` string to the input field
    - `"SHIFT"` - cycles through lowercase, uppercase and Caps Lock
    - `"BACKSPACE"` - Backspace key
    - `"ENTER"` - Enter key
    - `"SPACE"` - Space key
    - `"TAB"` - Tab key
    - `"LEFT"` - Left arrow
    - `"RIGHT"` - Right arrow
    - `"LAYER"` - switches to the layer specified in `target`
    - `"TOGGLE_LANGUAGE"` - cycles through available languages
    - `"HIDE"` - hides the keyboard

- `target`:  
    Name of the layer to switch to.

- `weight`:  
    Relative width of the key within its row.

- `alt`:  
    Optional array of alternate characters displayed in a popup after a long press.
