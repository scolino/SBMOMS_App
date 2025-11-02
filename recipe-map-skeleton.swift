import SwiftUI
import GoogleMaps

// MARK: - Main App
@main
struct RecipeMapApp: App {
    var body: some Scene {
        WindowGroup {
            ContentView()
        }
    }
}

// MARK: - Models
struct Recipe: Identifiable {
    let id = UUID()
    let name: String
    let cuisine: String
    let prepTime: Int
    let ingredients: [String]
    let instructions: String
}

// MARK: - Sample Data
class RecipeDatabase: ObservableObject {
    @Published var recipes: [Recipe] = [
        Recipe(
            name: "Spaghetti Carbonara",
            cuisine: "Italian",
            prepTime: 20,
            ingredients: ["Spaghetti", "Eggs", "Bacon", "Parmesan", "Black Pepper"],
            instructions: "Cook pasta. Fry bacon. Mix eggs and cheese. Combine all ingredients."
        ),
        Recipe(
            name: "Chicken Tikka Masala",
            cuisine: "Indian",
            prepTime: 45,
            ingredients: ["Chicken", "Yogurt", "Tomatoes", "Cream", "Spices"],
            instructions: "Marinate chicken. Cook in spiced tomato sauce. Add cream."
        ),
        Recipe(
            name: "Caesar Salad",
            cuisine: "American",
            prepTime: 15,
            ingredients: ["Romaine Lettuce", "Croutons", "Parmesan", "Caesar Dressing"],
            instructions: "Chop lettuce. Add croutons and cheese. Toss with dressing."
        )
    ]
    
    func addRecipe(_ recipe: Recipe) {
        recipes.append(recipe)
    }
    
    func deleteRecipe(at offsets: IndexSet) {
        recipes.remove(atOffsets: offsets)
    }
}

// MARK: - Main Content View (Tab Navigation)
struct ContentView: View {
    @StateObject private var recipeDB = RecipeDatabase()
    
    var body: some View {
        TabView {
            RecipesView()
                .tabItem {
                    Label("Recipes", systemImage: "book.fill")
                }
            
            MapView()
                .tabItem {
                    Label("Map", systemImage: "map.fill")
                }
        }
        .environmentObject(recipeDB)
    }
}

// MARK: - Recipes View
struct RecipesView: View {
    @EnvironmentObject var recipeDB: RecipeDatabase
    @State private var showingAddRecipe = false
    
    var body: some View {
        NavigationView {
            List {
                ForEach(recipeDB.recipes) { recipe in
                    NavigationLink(destination: RecipeDetailView(recipe: recipe)) {
                        RecipeRowView(recipe: recipe)
                    }
                }
                .onDelete(perform: recipeDB.deleteRecipe)
            }
            .navigationTitle("Recipes")
            .toolbar {
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button(action: { showingAddRecipe = true }) {
                        Image(systemName: "plus")
                    }
                }
                ToolbarItem(placement: .navigationBarLeading) {
                    EditButton()
                }
            }
            .sheet(isPresented: $showingAddRecipe) {
                AddRecipeView()
            }
        }
    }
}

// MARK: - Recipe Row
struct RecipeRowView: View {
    let recipe: Recipe
    
    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(recipe.name)
                .font(.headline)
            HStack {
                Text(recipe.cuisine)
                    .font(.subheadline)
                    .foregroundColor(.secondary)
                Spacer()
                Text("\(recipe.prepTime) min")
                    .font(.caption)
                    .foregroundColor(.secondary)
            }
        }
        .padding(.vertical, 4)
    }
}

// MARK: - Recipe Detail View
struct RecipeDetailView: View {
    let recipe: Recipe
    
    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 20) {
                HStack {
                    Text(recipe.cuisine)
                        .font(.subheadline)
                        .padding(.horizontal, 12)
                        .padding(.vertical, 6)
                        .background(Color.blue.opacity(0.2))
                        .cornerRadius(8)
                    
                    Spacer()
                    
                    HStack(spacing: 4) {
                        Image(systemName: "clock")
                        Text("\(recipe.prepTime) min")
                    }
                    .font(.subheadline)
                    .foregroundColor(.secondary)
                }
                
                VStack(alignment: .leading, spacing: 8) {
                    Text("Ingredients")
                        .font(.title2)
                        .bold()
                    
                    ForEach(recipe.ingredients, id: \.self) { ingredient in
                        HStack {
                            Image(systemName: "circle.fill")
                                .font(.system(size: 6))
                            Text(ingredient)
                        }
                    }
                }
                
                VStack(alignment: .leading, spacing: 8) {
                    Text("Instructions")
                        .font(.title2)
                        .bold()
                    
                    Text(recipe.instructions)
                        .lineSpacing(4)
                }
            }
            .padding()
        }
        .navigationTitle(recipe.name)
        .navigationBarTitleDisplayMode(.inline)
    }
}

// MARK: - Add Recipe View
struct AddRecipeView: View {
    @Environment(\.dismiss) var dismiss
    @EnvironmentObject var recipeDB: RecipeDatabase
    
    @State private var name = ""
    @State private var cuisine = ""
    @State private var prepTime = ""
    @State private var ingredients = ""
    @State private var instructions = ""
    
    var body: some View {
        NavigationView {
            Form {
                Section(header: Text("Basic Info")) {
                    TextField("Recipe Name", text: $name)
                    TextField("Cuisine", text: $cuisine)
                    TextField("Prep Time (minutes)", text: $prepTime)
                        .keyboardType(.numberPad)
                }
                
                Section(header: Text("Ingredients")) {
                    TextField("Ingredients (comma separated)", text: $ingredients)
                }
                
                Section(header: Text("Instructions")) {
                    TextEditor(text: $instructions)
                        .frame(height: 100)
                }
            }
            .navigationTitle("Add Recipe")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    Button("Cancel") {
                        dismiss()
                    }
                }
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button("Save") {
                        saveRecipe()
                    }
                    .disabled(name.isEmpty)
                }
            }
        }
    }
    
    private func saveRecipe() {
        let ingredientList = ingredients.split(separator: ",").map { String($0.trimmingCharacters(in: .whitespaces)) }
        let time = Int(prepTime) ?? 0
        
        let newRecipe = Recipe(
            name: name,
            cuisine: cuisine,
            prepTime: time,
            ingredients: ingredientList,
            instructions: instructions
        )
        
        recipeDB.addRecipe(newRecipe)
        dismiss()
    }
}

// MARK: - Map View
struct MapView: View {
    @State private var markers: [MapMarker] = [
        MapMarker(name: "Sample Restaurant", latitude: 37.7749, longitude: -122.4194),
        MapMarker(name: "Grocery Store", latitude: 37.7849, longitude: -122.4094)
    ]
    
    var body: some View {
        NavigationView {
            GoogleMapView(markers: markers)
                .navigationTitle("Map")
                .toolbar {
                    ToolbarItem(placement: .navigationBarTrailing) {
                        Button(action: {
                            // Add functionality to add new markers
                        }) {
                            Image(systemName: "plus")
                        }
                    }
                }
        }
    }
}

// MARK: - Google Map UIViewRepresentable
struct GoogleMapView: UIViewRepresentable {
    let markers: [MapMarker]
    
    // Default center (San Francisco)
    private let defaultLocation = CLLocationCoordinate2D(latitude: 37.7749, longitude: -122.4194)
    private let defaultZoom: Float = 12.0
    
    func makeUIView(context: Context) -> GMSMapView {
        let camera = GMSCameraPosition.camera(withLatitude: defaultLocation.latitude,
                                              longitude: defaultLocation.longitude,
                                              zoom: defaultZoom)
        let mapView = GMSMapView.map(withFrame: .zero, camera: camera)
        mapView.delegate = context.coordinator
        return mapView
    }
    
    func updateUIView(_ mapView: GMSMapView, context: Context) {
        // Clear existing markers
        mapView.clear()
        
        // Add markers
        for marker in markers {
            let position = CLLocationCoordinate2D(latitude: marker.latitude, longitude: marker.longitude)
            let gmsMarker = GMSMarker(position: position)
            gmsMarker.title = marker.name
            gmsMarker.map = mapView
        }
    }
    
    func makeCoordinator() -> Coordinator {
        Coordinator(self)
    }
    
    class Coordinator: NSObject, GMSMapViewDelegate {
        var parent: GoogleMapView
        
        init(_ parent: GoogleMapView) {
            self.parent = parent
        }
        
        // Handle marker taps
        func mapView(_ mapView: GMSMapView, didTap marker: GMSMarker) -> Bool {
            mapView.selectedMarker = marker
            return true
        }
    }
}

// MARK: - Map Marker Model
struct MapMarker: Identifiable {
    let id = UUID()
    let name: String
    let latitude: Double
    let longitude: Double
}

// MARK: - Preview
struct ContentView_Previews: PreviewProvider {
    static var previews: some View {
        ContentView()
    }
}