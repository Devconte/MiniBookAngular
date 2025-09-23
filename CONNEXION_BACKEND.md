# 🔗 Connexion Backend .NET - Instructions complètes

## ✅ Modifications déjà faites côté Angular

- ✅ URL configurée : `https://localhost:7237/api/posts` (ports réels de votre backend)
- ✅ Modèle Post adapté (userId au lieu d'author)
- ✅ Formulaire adapté (champ userId caché = 1)
- ✅ Affichage adapté (user.username ou user.firstName)

## 🔧 Modifications nécessaires côté Backend (.NET)

### **1. Ajouter CORS dans Program.cs**

**Après la ligne 21** (`builder.Services.AddAuthorization();`) :

```csharp
// CORS pour Angular
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});
```

**Après la ligne 47** (`app.UseRouting();`) :

```csharp
// CORS - avant UseAuthentication
app.UseCors("AllowAngular");
```

### **2. Désactiver temporairement l'authentification**

Dans `Controllers/ApiController.cs`, **commentez la ligne 11** :

```csharp
// [Authorize] // 🔒 Temporairement désactivé pour tests
```

## 🚀 Test de la connexion

### **1. Démarrer le backend .NET**

```bash
cd /Users/devconte/Desktop/CSharp/MiniBook/MiniBook
dotnet run
```

### **2. Vérifier le port**

Le backend affichera quelque chose comme :

```
📍 Application Web : https://localhost:7237
🔗 API Posts      : https://localhost:7237/api/posts
```

### **3. Ajuster l'URL si nécessaire**

Si le port est différent, modifiez dans `post.service.ts` :

```typescript
private apiUrl = 'https://localhost:VOTRE_PORT/api/posts';
```

### **4. Démarrer Angular**

```bash
cd /Users/devconte/Desktop/Angular/minibookfront
npm start
```

### **5. Tester**

- Ouvrez `http://localhost:4200`
- Vous devriez voir les posts existants
- Testez l'ajout d'un nouveau post

## 🐛 Problèmes possibles

### ❌ Erreur CORS

```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution** : Vérifiez que CORS est bien ajouté dans Program.cs

### ❌ Erreur 401 Unauthorized

```
GET https://localhost:7000/api/posts 401 (Unauthorized)
```

**Solution** : Désactivez `[Authorize]` dans ApiController.cs

### ❌ Erreur certificat SSL

```
NET::ERR_CERT_AUTHORITY_INVALID
```

**Solution** : Changez l'URL pour HTTP :

```typescript
private apiUrl = 'http://localhost:5000/api/posts';
```

### ❌ Erreur de port

```
GET https://localhost:7000/api/posts net::ERR_CONNECTION_REFUSED
```

**Solution** : Vérifiez le port réel dans les logs du backend .NET

## 🔐 Pour la production

Après les tests, vous pourrez :

1. Réactiver l'authentification
2. Implémenter un système de login Angular
3. Gérer les tokens JWT
4. Ajouter un vrai système d'utilisateurs

## 📞 Support

Si vous avez des erreurs :

1. Vérifiez les logs du backend .NET
2. Vérifiez la console Angular (F12)
3. Testez l'API directement : `curl https://localhost:7000/api/posts`
