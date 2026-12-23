package com.homecash.app;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Después de super: antes usaría el tema de arranque y mostraría la barra de título.
        EdgeToEdge.enable(this);
    }
}
