# 🔧 Debugging CORS - Solutions

## 🚨 Le problème

CORS ne fonctionne pas malgré la configuration. Le backend répond `204 No Content` sans headers CORS.

## ✅ Solutions à essayer dans l'ordre :

### **1. Solution immédiate : Configuration CORS globale**

Remplacez TOUTE la section CORS dans Program.cs par :

```csharp
// CORS - Configuration globale pour développement
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});
```

Et dans le pipeline, remplacez :

```csharp
app.UseCors("AllowAngular");
```

Par :

```csharp
app.UseCors(); // Utilise la politique par défaut
```

### **2. Si solution 1 ne marche pas : CORS manuel**

Ajoutez ce middleware personnalisé AVANT `app.UseCors()` :

```csharp
app.Use(async (context, next) =>
{
    context.Response.Headers.Add("Access-Control-Allow-Origin", "*");
    context.Response.Headers.Add("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    context.Response.Headers.Add("Access-Control-Allow-Headers", "*");

    if (context.Request.Method == "OPTIONS")
    {
        context.Response.StatusCode = 200;
        return;
    }

    await next();
});
```

### **3. Test simple sans authentification**

Créez un endpoint de test dans votre contrôleur :

```csharp
[HttpGet]
[Route("api/test")]
public IActionResult Test()
{
    return Ok(new { message = "CORS fonctionne!", time = DateTime.Now });
}
```

## 🧪 Test après modifications

1. **Arrêtez complètement** votre backend (Ctrl+C)
2. **Attendez 2-3 secondes**
3. **Relancez** : `dotnet run`
4. **Testez** : `curl -v http://localhost:5179/api/test`
5. **Puis testez Angular**

## 🔍 Vérification

Si ça marche, vous devriez voir dans les headers :

```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
```
